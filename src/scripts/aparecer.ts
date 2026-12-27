/* Aparecimento do conteúdo conforme a página rola.
   - Títulos: letra por letra, saindo do desfoque. Demais textos: palavra por palavra.
   - Fotos: máscara que sobe de baixo para cima.
   - Botões: da esquerda para a direita, depois dos textos.
   - Cards da primeira dobra: da direita para a esquerda, depois dos textos.
   O texto é dividido só durante a animação; no fim, o HTML volta a ser o original.
   A classe .anima vem do <head> e não existe sem JavaScript ou com movimento reduzido. */
type Modo = 'letras' | 'palavras' | 'bloco' | 'botao' | 'foto';

const raiz = document.documentElement;
const SUAVE = 'cubic-bezier(0.22, 0.7, 0.2, 1)';
const DESLIZA = 'cubic-bezier(0.16, 1, 0.3, 1)';
const MASCARA = 'cubic-bezier(0.7, 0, 0.15, 1)';

const celular = matchMedia('(max-width: 759px)');

const pronto = (el: Element) => el.removeAttribute('data-espera');

/** Troca cada nó de texto por letras ou palavras em <span>; devolve também como desfazer.
    As quebras de linha são medidas antes e fixadas, para o texto não pular durante o efeito. */
function dividir(el: HTMLElement, porLetra: boolean) {
  const anda = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const trecho = document.createRange();
  const meiaLinha = parseFloat(getComputedStyle(el).fontSize) * 0.6;
  const nos: { no: Text; pedacos: { texto: string; quebra: boolean }[] }[] = [];
  let y: number | undefined;
  while (anda.nextNode()) {
    const no = anda.currentNode as Text;
    if (!no.data.trim() || no.parentElement!.closest('.oculto')) continue;
    let fim = 0;
    const pedacos = no.data.split(/(\s+)|(?<=-)/).filter(Boolean).map((texto) => {
      trecho.setStart(no, fim);
      trecho.setEnd(no, (fim += texto.length));
      if (!texto.trim()) return { texto, quebra: false };
      const r = trecho.getClientRects()[0];
      const meio = r ? r.top + r.height / 2 : (y ?? 0);
      const quebra = y !== undefined && meio - y > meiaLinha;
      if (y === undefined || quebra) y = meio;
      return { texto, quebra };
    });
    nos.push({ no, pedacos });
  }
  // Texto corrido no celular: anima em grupos de palavras, para o aparelho não engasgar
  const total = nos.reduce((n, x) => n + x.pedacos.filter((p) => p.texto.trim()).length, 0);
  const porGrupo = porLetra ? 1 : Math.ceil(total / (celular.matches ? 12 : 48));
  const partes: HTMLElement[] = [];
  const antes = el.style.whiteSpace;
  const grupos = nos.map(({ no, pedacos }) => {
    const grupo = document.createElement('span');
    let juntas = 0; // palavras já reunidas no último <span>
    for (const { texto, quebra } of pedacos) {
      if (quebra) {
        grupo.append(document.createElement('br'));
        juntas = 0;
      }
      if (juntas && juntas < porGrupo) {
        partes.at(-1)!.append(texto);
        if (texto.trim()) juntas++;
        continue;
      }
      if (!texto.trim()) {
        grupo.append(texto);
        continue;
      }
      juntas = porGrupo > 1 ? 1 : 0;
      for (const t of porLetra ? Array.from(texto) : [texto]) {
        const s = document.createElement('span');
        s.textContent = t;
        grupo.append(s);
        partes.push(s);
      }
    }
    no.replaceWith(grupo);
    return grupo;
  });
  el.style.whiteSpace = 'nowrap';
  const juntar = () => {
    grupos.forEach((g, i) => g.isConnected && g.replaceWith(nos[i].no));
    el.style.whiteSpace = antes;
    if (!el.getAttribute('style')) el.removeAttribute('style');
  };
  return { partes, juntar };
}

/** Anima um elemento e devolve o momento (ms) em que ele já está praticamente legível. */
function revelar(el: HTMLElement, modo: Modo, atraso = 0): number {
  if (modo === 'letras' || modo === 'palavras') {
    const letras = modo === 'letras';
    const { partes, juntar } = dividir(el, letras);
    const passo = Math.min(letras ? 20 : 24, (letras ? 820 : 640) / partes.length);
    const duration = letras ? 850 : 750;
    const desfoque = letras ? 'blur(0.2em)' : 'blur(0.4em)';
    const anims = partes.map((s, i) =>
      s.animate([{ opacity: 0, filter: desfoque }, { opacity: 1, filter: 'blur(0)' }], { duration, delay: atraso + i * passo, easing: SUAVE, fill: 'backwards' }),
    );
    pronto(el);
    Promise.allSettled(anims.map((a) => a.finished)).then(juntar);
    return atraso + partes.length * passo + duration * 0.45;
  }
  if (modo === 'foto') {
    el.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1250, delay: atraso, easing: MASCARA, fill: 'backwards' });
    el.querySelectorAll('img').forEach((img) => img.animate([{ scale: 1.16 }, { scale: 1 }], { duration: 1700, delay: atraso, easing: DESLIZA, fill: 'backwards' }));
    pronto(el);
    return atraso + 700;
  }
  if (modo === 'botao') {
    el.animate([{ opacity: 0, transform: 'translateX(-56px)' }, { opacity: 1, transform: 'none' }], { duration: 1000, delay: atraso, easing: DESLIZA, fill: 'backwards' });
    pronto(el);
    return atraso + 400;
  }
  el.animate([{ opacity: 0, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 850, delay: atraso, easing: SUAVE, fill: 'backwards' });
  pronto(el);
  return atraso + 400;
}

function preparar() {
  const largo = matchMedia('(min-width: 900px)').matches;
  const alvos = new Map<HTMLElement, Modo>();
  const pegar = (sel: string) => [...document.querySelectorAll<HTMLElement>(sel)];
  // Fora: o que está recolhido em outro slide ou card e já tem a própria transição
  const fora = [
    '.oculto', '.ver', '.guia', '.tira', '.palco figure', '[data-letreiro]', '[data-pista] > figure:not(:first-child)',
    '.trilho > :not(:first-child)', largo ? '[data-socio]:not(.aberto)' : '.nada',
  ].join(',');
  const por = (el: HTMLElement, m: Modo) => !alvos.has(el) && !el.closest(fora) && alvos.set(el, m);

  pegar('main .btn, main .elo').forEach((e) => por(e, 'botao'));
  pegar('.rotulo, footer a, main .valor, #por-que .marca, main .passos, #lista-servicos h3 svg, [data-pausa]').forEach((e) => por(e, 'bloco'));
  pegar('main [data-parallax]').forEach((e) => por(e, 'foto'));
  pegar('#lista-servicos .palco').forEach((e) => alvos.set(e, 'foto'));
  pegar('main :is(h1, h2)').forEach((e) => por(e, 'letras'));

  // Todos os outros textos: sobe de cada nó de texto até o bloco que o contém
  for (const area of pegar('main, footer')) {
    const anda = document.createTreeWalker(area, NodeFilter.SHOW_TEXT);
    while (anda.nextNode()) {
      const t = anda.currentNode as Text;
      if (!t.data.trim() || t.parentElement!.closest('.btn, .elo, .rotulo, footer a, .valor, .passos, [data-pausa], .bandeja, h1, h2, script, style, .oculto')) continue;
      let b = t.parentElement!;
      while (b !== area && getComputedStyle(b).display.startsWith('inline')) b = b.parentElement!;
      por(b, 'palavras');
    }
  }

  // Primeira dobra: roteiro próprio, na ordem título → descrição → botões → cards
  const hero = document.querySelector<HTMLElement>('.hero')!;
  const naHero = [...alvos.keys()].filter((e) => hero.contains(e));
  naHero.forEach((e) => alvos.delete(e));
  const bandeja = hero.querySelector<HTMLElement>('.bandeja')!;

  alvos.forEach((m, el) => el.setAttribute('data-espera', m));
  naHero.forEach((e) => e.setAttribute('data-espera', e.matches('[data-parallax]') ? 'foto' : ''));
  bandeja.setAttribute('data-espera', '');
  const letreiro = document.querySelector<HTMLElement>('[data-letreiro]');
  letreiro?.setAttribute('data-espera', '');
  raiz.dataset.pronto = '';

  const abrirHero = () => {
    const q = (s: string) => hero.querySelector<HTMLElement>(s)!;
    revelar(q('.quadro'), 'foto');
    revelar(q('.chapeu'), 'palavras', 250);
    const t1 = revelar(q('h1'), 'letras', 350);
    const t2 = revelar(q('.linha'), 'palavras', 700);
    const t = Math.max(t1, t2);
    revelar(q('.selo'), 'palavras', t);
    hero.querySelectorAll<HTMLElement>('.acoes .btn').forEach((b, i) => revelar(b, 'botao', t + i * 130));
    bandeja.animate([{ opacity: 0, transform: 'translateX(90px)' }, { opacity: 1, transform: 'none' }], { duration: 1200, delay: t + 150, easing: DESLIZA, fill: 'backwards' });
    [...bandeja.children].forEach((c, i) =>
      c.animate([{ opacity: 0, transform: 'translateX(70px)' }, { opacity: 1, transform: 'none' }], { duration: 1100, delay: t + 250 + i * 110, easing: DESLIZA, fill: 'backwards' }),
    );
    pronto(bandeja);
  };

  // Demais seções: cada item espera um pouco o anterior; botões esperam os textos da seção
  const livre = new WeakMap<Element, number>();
  const ver = (es: IntersectionObserverEntry[], o: IntersectionObserver) => {
    const agora = performance.now();
    const itens = es.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
    itens.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    let texto = 0;
    let foto = 0;
    const botoes: HTMLElement[] = [];
    for (const el of itens) {
      o.unobserve(el);
      if (el === hero) {
        abrirHero();
        continue;
      }
      if (el === letreiro) {
        pronto(el);
        el.querySelectorAll<HTMLElement>('ul').forEach((ul) =>
          [...ul.children].forEach((li, i) => {
            revelar(li.querySelector<HTMLElement>('[data-parallax]')!, 'foto', Math.min(i, 5) * 120);
            revelar(li.querySelector<HTMLElement>('figcaption')!, 'bloco', 500 + Math.min(i, 5) * 120);
          }),
        );
        continue;
      }
      const m = alvos.get(el)!;
      if (m === 'botao') {
        botoes.push(el);
        continue;
      }
      const secao = el.closest('section, footer')!;
      const fim = revelar(el, m, m === 'foto' ? Math.min(foto++, 4) * 130 : Math.min(texto++, 8) * 90);
      if (m !== 'foto') livre.set(secao, Math.max(livre.get(secao) ?? 0, agora + fim));
    }
    botoes.forEach((b, i) => revelar(b, 'botao', Math.max(0, (livre.get(b.closest('section, footer')!) ?? 0) - agora) + i * 110));
  };
  const olho = new IntersectionObserver(ver, { rootMargin: '0px 0px -9% 0px' });
  const olhoFim = new IntersectionObserver(ver); // rodapé: o fim da página não passa da margem acima
  alvos.forEach((_, el) => (el.closest('footer') ? olhoFim : olho).observe(el));
  if (letreiro) olho.observe(letreiro);
  olhoFim.observe(hero);
}

if (raiz.classList.contains('anima')) {
  // Espera as fontes por no máximo 0,4 s, para as letras não trocarem de desenho no meio
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 400))]).then(preparar);
}
