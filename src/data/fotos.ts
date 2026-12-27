import type { ImageMetadata } from 'astro';

const obras = import.meta.glob<{ default: ImageMetadata }>('../assets/obras/*/*.jpg', { eager: true });
const pessoas = import.meta.glob<{ default: ImageMetadata }>('../assets/pessoas/*.{jpg,png}', { eager: true });

export function fotoObra(caminho: string): ImageMetadata {
  const f = obras[`../assets/obras/${caminho}.jpg`];
  if (!f) throw new Error(`Foto não encontrada: ${caminho}`);
  return f.default;
}

/** Todas as fotos de uma obra: primeiro as do cartão, depois as demais. */
export function fotosDaObra(slug: string, primeiras: string[]) {
  const todas = Object.keys(obras)
    .filter((k) => k.includes(`/obras/${slug}/`))
    .map((k) => k.split('/').pop()!.replace('.jpg', ''))
    .sort();
  return [...primeiras, ...todas.filter((n) => !primeiras.includes(n))].map((n) => fotoObra(`${slug}/${n}`));
}

export function fotoPessoa(nome: string): ImageMetadata {
  const k = Object.keys(pessoas).find((k) => k.split('/').pop()!.replace(/\.\w+$/, '') === nome);
  if (!k) throw new Error(`Foto não encontrada: ${nome}`);
  return pessoas[k].default;
}
