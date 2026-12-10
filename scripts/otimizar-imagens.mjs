// Otimiza as imagens de public/media para o tamanho real de exibição (2x para telas retina),
// preservando a qualidade perceptual. Gera arquivos novos "<nome>-<largura>.<ext>" — os originais
// só são removidos quando o OneDrive/Windows liberar o lock.
// Uso: node scripts/otimizar-imagens.mjs
import { existsSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const mediaDir = resolve(root, "public/media");

// Largura alvo = 2x a largura máxima de exibição no site; qualidade alta (imperceptível).
const alvos = [
  { arquivo: "jose-cabral.webp", largura: 640, qualidade: 82 },
  { arquivo: "livro-01.jpg", largura: 600, qualidade: 82 },
  { arquivo: "livro-02.jpg", largura: 600, qualidade: 82 },
];

const kb = (bytes) => Math.round(bytes / 1024);
const saida = (arquivo, largura) => {
  const ponto = arquivo.lastIndexOf(".");
  return `${arquivo.slice(0, ponto)}-${largura}${arquivo.slice(ponto)}`;
};

for (const { arquivo, largura, qualidade } of alvos) {
  const caminho = resolve(mediaDir, arquivo);
  const destino = resolve(mediaDir, saida(arquivo, largura));
  if (existsSync(destino)) {
    console.log(`${saida(arquivo, largura)}: já existe (${kb(statSync(destino).size)} KB) — mantido`);
    continue;
  }
  const meta = await sharp(caminho).metadata();
  if ((meta.width ?? 0) <= largura) {
    console.log(`${arquivo}: já tem ${meta.width}px (<= ${largura}px) — nada a fazer`);
    continue;
  }
  await sharp(caminho)
    .resize({ width: largura, withoutEnlargement: true })
    [arquivo.endsWith(".webp") ? "webp" : "jpeg"]({ quality: qualidade })
    .toFile(destino);
  const nova = await sharp(destino).metadata();
  const antes = statSync(caminho).size;
  const depois = statSync(destino).size;
  console.log(
    `${saida(arquivo, largura)}: ${meta.width}px ${kb(antes)} KB -> ${nova.width}x${nova.height} ${kb(depois)} KB (-${kb(antes - depois)} KB, -${Math.round((1 - depois / antes) * 100)}%)`,
  );
}