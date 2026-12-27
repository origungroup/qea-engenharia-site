const $ = <T extends Element>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/* ---------- Origem da campanha: segue junto para o formulário ---------- */
const CODIGOS = ['gclid', 'gbraid', 'wbraid', 'fbclid'];
const origem = [...new URLSearchParams(location.search)].filter(([k]) => CODIGOS.includes(k) || k.startsWith('utm_'));
if (origem.length) {
  $$<HTMLAnchorElement>('a[data-orcamento]').forEach((a) => {
    const u = new URL(a.href);
    origem.forEach(([k, v]) => u.searchParams.has(k) || u.searchParams.set(k, v));
    a.href = u.href;
  });
}

/* ---------- Rolagem: linha do cabeçalho e parallax das fotos ----------
   A foto anda um pouco mais devagar que a página, dentro da moldura fixa. */
const topo = $('[data-topo]')!;
const parado = matchMedia('(prefers-reduced-motion: reduce)');
const CURSO = 0.12; // sobra da foto em cada lado; igual ao CSS de [data-parallax]
const naTela = new Set<HTMLElement>();
let pedido = 0;
const rolar = () => {
  pedido = 0;
  topo.classList.toggle('rolou', scrollY > 8);
  if (parado.matches) return;
  const alto = innerHeight;
  const medidas = [...naTela].map((m) => [m, m.getBoundingClientRect()] as const);
  for (const [m, r] of medidas) {
    const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - alto / 2) / ((alto + r.height) / 2)));
    (m.firstElementChild as HTMLElement).style.transform = `translate3d(0, ${(-p * Number(m.dataset.curso ?? CURSO) * r.height).toFixed(2)}px, 0)`;
  }
};
const pedir = () => (pedido ||= requestAnimationFrame(rolar));
const olheiro = new IntersectionObserver(
  (es) => {
    es.forEach((e) => naTela[e.isIntersecting ? 'add' : 'delete'](e.target as HTMLElement));
    pedir();
  },
  { rootMargin: '15% 0px' },
);
$$<HTMLElement>('[data-parallax]').forEach((m) => olheiro.observe(m));
addEventListener('scroll', pedir, { passive: true });
addEventListener('resize', pedir);
rolar();

/* ---------- Cabeçalho ---------- */
const acao = $<HTMLElement>('[data-acao]')!;
const ctaHero = $('[data-cta-hero]');
if (ctaHero) {
  new IntersectionObserver(
    ([e]) => {
      const passou = !e.isIntersecting && e.boundingClientRect.top < 100;
      acao.classList.toggle('visivel', passou);
      acao.inert = !passou;
    },
    { rootMargin: '-64px 0px 0px' },
  ).observe(ctaHero);
}
const botaoMenu = $<HTMLButtonElement>('[data-menu]')!;
const painel = $<HTMLElement>('#menu-celular')!;
const menu = (abrir: boolean) => {
  botaoMenu.setAttribute('aria-expanded', String(abrir));
  painel.hidden = !abrir;
  document.documentElement.style.overflow = abrir ? 'hidden' : '';
};
botaoMenu.addEventListener('click', () => menu(painel.hidden));
painel.addEventListener('click', (e) => (e.target as Element).closest('a') && menu(false));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !painel.hidden) {
    menu(false);
    botaoMenu.focus();
  }
});
matchMedia('(min-width: 1000px)').addEventListener('change', () => menu(false));

/* ---------- Carrosséis (obras e depoimentos) ---------- */
const semMovimento = matchMedia('(prefers-reduced-motion: reduce)');
$$<HTMLElement>('[data-carrossel]').forEach((c) => {
  const trilho = $<HTMLElement>('[data-trilho]', c)!;
  const conta = $<HTMLElement>('[data-conta]', c)!;
  const setas = $$<HTMLButtonElement>('[data-passo]', c);
  const itens = [...trilho.children] as HTMLElement[];
  const ajustaAltura = 'altura' in c.dataset;
  let atual = 0;
  const pintar = () => {
    conta.textContent = `${atual + 1}/${itens.length}`;
    setas.forEach((s) => (s.disabled = s.dataset.passo === '1' ? atual === itens.length - 1 : atual === 0));
    itens.forEach((it, i) => (it.inert = i !== atual));
    if (ajustaAltura) trilho.style.height = `${itens[atual].offsetHeight}px`;
  };
  setas.forEach((s) =>
    s.addEventListener('click', () => {
      const alvo = Math.max(0, Math.min(itens.length - 1, atual + Number(s.dataset.passo)));
      trilho.scrollTo({ left: alvo * trilho.clientWidth, behavior: semMovimento.matches ? 'auto' : 'smooth' });
    }),
  );
  trilho.addEventListener(
    'scroll',
    () => {
      const i = Math.round(trilho.scrollLeft / trilho.clientWidth);
      if (i !== atual) {
        atual = i;
        pintar();
      }
    },
    { passive: true },
  );
  if (ajustaAltura) new ResizeObserver(pintar).observe(itens[0]);
  pintar();
});

/* ---------- Letreiro de fotos: desacelera com o cursor em cima ---------- */
$$<HTMLElement>('[data-letreiro]').forEach((l) => {
  const anim = l.firstElementChild!.getAnimations()[0];
  if (!anim) return;
  const pausa = $<HTMLButtonElement>('[data-pausa]', l.parentElement!)!;
  let alvo = 1;
  let taxa = 1;
  let quadro = 0;
  const ajustar = () => {
    taxa += (alvo - taxa) * 0.12;
    const fim = Math.abs(alvo - taxa) < 0.01;
    if (fim) taxa = alvo;
    anim.playbackRate = taxa;
    quadro = fim ? 0 : requestAnimationFrame(ajustar);
  };
  const ritmo = (v: number) => {
    alvo = v;
    quadro ||= requestAnimationFrame(ajustar);
  };
  l.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && ritmo(0.5));
  l.addEventListener('pointerleave', () => ritmo(1));
  pausa.hidden = false;
  pausa.addEventListener('click', () => {
    const parar = anim.playState !== 'paused';
    parar ? anim.pause() : anim.play();
    pausa.setAttribute('aria-pressed', String(parar));
  });
});

/* ---------- Números: contam ao chegar ao centro da tela ---------- */
if (!semMovimento.matches) {
  const contar = (el: HTMLElement) => {
    const ate = Number(el.dataset.ate);
    const dura = ate > 100 ? 2000 : 1300;
    const t0 = performance.now();
    const passo = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / dura));
      el.textContent = Math.round(ate * (1 - (1 - p) ** 3)).toLocaleString('pt-BR', { useGrouping: 'always' } as unknown as Intl.NumberFormatOptions);
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };
  const vigia = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        vigia.unobserve(e.target);
        contar(e.target as HTMLElement);
      }),
    { rootMargin: '-28% 0px -28%' },
  );
  $$<HTMLElement>('[data-ate]').forEach((el) => {
    if (el.getBoundingClientRect().bottom < 0) return;
    el.style.minWidth = `${el.offsetWidth / parseFloat(getComputedStyle(el).fontSize)}em`;
    el.textContent = '0';
    vigia.observe(el);
  });
}

/* ---------- Serviços: abre um por vez e troca a foto ---------- */
$$<HTMLElement>('[data-servicos]').forEach((s) => {
  const botoes = $$<HTMLButtonElement>('[aria-expanded]', s);
  const imagens = $$('[data-imagem]', s);
  const mostrar = (i: number, abrir = true) => {
    botoes.forEach((x, j) => x.setAttribute('aria-expanded', String(j === i && abrir)));
    if (abrir) imagens.forEach((im, j) => im.classList.toggle('ativa', j === i));
  };
  botoes.forEach((b, i) => b.addEventListener('click', () => mostrar(i, b.getAttribute('aria-expanded') !== 'true')));
  $$<HTMLElement>('[data-abre-servico]').forEach((c) => c.addEventListener('click', () => mostrar(Number(c.dataset.abreServico))));
});

/* ---------- Ler mais (o texto inteiro já está no HTML) ---------- */
$$<HTMLButtonElement>('[data-ler]').forEach((b) => {
  const resto = document.getElementById(b.getAttribute('aria-controls')!)!;
  const mostrar = (v: boolean) => {
    resto.hidden = !v;
    b.setAttribute('aria-expanded', String(v));
    b.textContent = v ? 'Ler menos' : 'Ler mais';
  };
  b.hidden = false;
  mostrar(false);
  b.addEventListener('click', () => mostrar(resto.hidden));
});

/* ---------- Sócios: um card aberto por vez (desktop) ---------- */
$$<HTMLElement>('[data-socios]').forEach((grupo) => {
  const largo = matchMedia('(min-width: 900px) and (scripting: enabled)');
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  const cartoes = $$<HTMLElement>('[data-socio]', grupo);
  const guia = $<HTMLElement>('[data-guia]', grupo)!;
  const guiaTexto = $('[data-guia-texto]', grupo)!;
  const TEMPO = 18000; // leitura de cada apresentação antes da troca sozinha
  let atual = 0;
  let sozinho = !parado.matches; // para de vez quando a pessoa escolhe um card
  let sobre = false;
  let foco = false;
  let aVista = false;
  let relogio: Animation | undefined;

  const seguinte = () => (atual + 1) % cartoes.length;
  const ritmo = () => {
    if (!relogio) return;
    if (sozinho && largo.matches && aVista && !sobre && !foco && !document.hidden) relogio.play();
    else relogio.pause();
  };
  const contar = () => {
    relogio?.cancel();
    relogio = undefined;
    if (!sozinho) return;
    relogio = $<HTMLElement>('[data-linha]', cartoes[atual])!.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], TEMPO);
    relogio.onfinish = () => abrir(seguinte());
    ritmo();
  };
  const abrir = (i: number) => {
    atual = i;
    cartoes.forEach((c, j) => c.classList.toggle('aberto', j === i));
    guiaTexto.textContent = `Conhecer ${cartoes[seguinte()].dataset.nome}`;
    contar();
  };
  const escolher = (i: number) => {
    sozinho = false;
    abrir(i);
  };

  cartoes.forEach((c, i) => {
    $('[data-tira]', c)!.addEventListener('click', (e) => {
      e.stopPropagation();
      escolher(i);
      $<HTMLElement>('[data-painel]', c)!.focus({ preventScroll: true });
    });
    c.addEventListener('click', () => {
      if (!largo.matches || i !== atual || getSelection()?.toString()) return;
      escolher(seguinte());
    });
  });

  // Pílula: segue o cursor com um pequeno atraso e não sai do conjunto
  let x = 0, y = 0, ax = 0, ay = 0, quadro = 0;
  const seguir = () => {
    const passo = parado.matches ? 1 : 0.16;
    x += (ax - x) * passo;
    y += (ay - y) * passo;
    guia.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    quadro = Math.abs(ax - x) + Math.abs(ay - y) > 0.3 ? requestAnimationFrame(seguir) : 0;
  };
  grupo.addEventListener('pointermove', (e) => {
    if (!largo.matches || !mouse.matches) return;
    const r = grupo.getBoundingClientRect();
    ax = Math.min(e.clientX - r.left + 16, r.width - guia.offsetWidth - 8);
    ay = Math.min(e.clientY - r.top + 18, r.height - guia.offsetHeight - 8);
    const noAberto = !!(e.target as Element).closest('.aberto');
    if (noAberto && !guia.classList.contains('visivel')) [x, y] = [ax, ay];
    guia.classList.toggle('visivel', noAberto);
    quadro ||= requestAnimationFrame(seguir);
  });
  grupo.addEventListener('pointerenter', (e) => { sobre = e.pointerType === 'mouse'; ritmo(); });
  grupo.addEventListener('pointerleave', () => { sobre = false; guia.classList.remove('visivel'); ritmo(); });
  grupo.addEventListener('focusin', () => { foco = true; ritmo(); });
  grupo.addEventListener('focusout', () => { foco = false; ritmo(); });
  document.addEventListener('visibilitychange', ritmo);
  largo.addEventListener('change', ritmo);
  new IntersectionObserver(([e]) => { aVista = e.isIntersecting; ritmo(); }, { threshold: 0.5 }).observe(grupo);
  abrir(0);
});

/* ---------- Galeria ---------- */
type Foto = { s: string; g: string; w: number; h: number };
type Obra = { nome: string; credito?: string; fotos: Foto[] };
const obras: Record<string, Obra> = JSON.parse($('#dados-galeria')!.textContent!);
const dialogo = $<HTMLDialogElement>('#galeria')!;
const foto = $<HTMLImageElement>('[data-foto]', dialogo)!;
const conjunto = (f: Foto) => `${f.s} 900w, ${f.g} 1700w`;
let obra: Obra;
let n = 0;
const ir = (i: number) => {
  const total = obra.fotos.length;
  n = (i + total) % total;
  const f = obra.fotos[n];
  foto.width = f.w;
  foto.height = f.h;
  foto.sizes = '100vw';
  foto.srcset = conjunto(f);
  foto.alt = `${obra.nome}, foto ${n + 1}`;
  $('[data-conta]', dialogo)!.textContent = `${n + 1}/${total}`;
  const proxima = new Image();
  proxima.sizes = '100vw';
  proxima.srcset = conjunto(obra.fotos[(n + 1) % total]);
};
$$<HTMLElement>('[data-galeria]').forEach((b) =>
  b.addEventListener('click', () => {
    obra = obras[b.dataset.galeria!];
    $('[data-nome]', dialogo)!.textContent = obra.nome;
    $('[data-credito]', dialogo)!.textContent = obra.credito ?? '';
    ir(Number(b.dataset.indice));
    dialogo.showModal();
    document.documentElement.style.overflow = 'hidden';
  }),
);
dialogo.addEventListener('close', () => (document.documentElement.style.overflow = ''));
$('[data-fechar]', dialogo)!.addEventListener('click', () => dialogo.close());
$$<HTMLElement>('[data-passo]', dialogo).forEach((s) => s.addEventListener('click', () => ir(n + Number(s.dataset.passo))));
dialogo.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') ir(n + 1);
  if (e.key === 'ArrowLeft') ir(n - 1);
});
const palco = $<HTMLElement>('[data-palco]', dialogo)!;
let x0 = NaN;
palco.addEventListener('touchstart', (e) => (x0 = e.touches.length === 1 ? e.touches[0].clientX : NaN), { passive: true });
palco.addEventListener(
  'touchend',
  (e) => {
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 45) ir(n + (dx < 0 ? 1 : -1));
  },
  { passive: true },
);

export {};
