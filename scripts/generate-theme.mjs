// scripts/generate-theme.mjs
//
// Gera o item de tema do registry (`theme`) a partir da camada canônica de
// tokens do gov.br (@govbr-ds/core → dist/core-tokens.min.css).
//
// Saídas:
//   1. registry/new-york/theme/theme.css  → CSS autossuficiente do tema
//        - :root com TODOS os tokens gov.br (verbatim) + ponte semântica shadcn
//        - @theme inline mapeando os tokens shadcn para utilitários Tailwind v4
//        - @layer base reproduzindo o `body` do DS (família Rawline + corpo em
//          --font-size-scale-base/--font-weight-regular/--font-line-height-medium)
//   2. upsert do item "theme" em registry.json (com `files`, para o `shadcn build`
//        emitir public/r/theme.json — itens sem `files` são pulados pelo build)
//
// Regra de ouro (CLAUDE.md): o core-tokens decide TOKEN. Nada de valor literal —
// a única camada curada é a PONTE semântica, e ela só usa `var(--token-govbr)`.
//
// Atualizar o core = `pnpm add -D @govbr-ds/core@x` e reexecutar este script.
//
// Uso: node scripts/generate-theme.mjs

import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const CORE_TOKENS = resolve(
  ROOT,
  "node_modules/@govbr-ds/core/dist/core-tokens.min.css"
);
const CORE_PKG = resolve(ROOT, "node_modules/@govbr-ds/core/package.json");
const REGISTRY_JSON = resolve(ROOT, "registry.json");
const THEME_DIR = resolve(ROOT, "registry/new-york/theme");
const THEME_CSS = resolve(THEME_DIR, "theme.css");
const THEME_CSS_REL = "registry/new-york/theme/theme.css";
// Onde o arquivo cai no projeto consumidor (precisa ser importado no globals.css;
// instrução documentada no README).
const THEME_TARGET = "app/theme-govbr.css";

// Fontes Rawline (OFL): NÃO passam pelo mecanismo `files` do registry (o build
// inlina conteúdo como UTF-8 e corromperia binário). São hospedadas por nós
// (GitHub Pages) e o @font-face aponta para a URL absoluta abaixo.
// A URL base é finalizada no deploy (tarefa 4); default derivado do homepage.
const FONTS_DIR = resolve(ROOT, "public/fonts/rawline");
const FONTS_BASE_URL =
  process.env.RAWLINE_BASE_URL ||
  "https://juceza.github.io/shadcn-govbr/fonts/rawline";

// Marcador da GERAÇÃO do tema (responde "que geração de tema este projeto tem?").
const THEME_GENERATION = "2";

// ---------------------------------------------------------------------------
// 1. Extrai TODOS os tokens canônicos do gov.br, em ordem, verbatim.
// ---------------------------------------------------------------------------
function extractGovbrTokens(css) {
  const tokens = [];
  const re = /--([a-z0-9-]+)\s*:\s*([^;}]+)/gi;
  let m;
  while ((m = re.exec(css)) !== null) tokens.push([m[1], m[2].trim()]);
  return tokens;
}

// ---------------------------------------------------------------------------
// 2. Ponte curada shadcn ← gov.br. "Ajuste, não reinterpretação": cada variável
//    semântica do shadcn aponta para o token gov.br mais próximo. SÓ `var()`.
//    Toda escolha aqui é DECISÃO DE DESIGN e deve estar no CHANGELOG.
//    (--background e --color já existem no gov.br; não os redefinimos.)
// ---------------------------------------------------------------------------
const SHADCN_BRIDGE = [
  ["radius", "var(--surface-rounder-sm)", "raio base (surface-rounder-sm = 4px)"],
  ["foreground", "var(--color)", "texto base (gray-80)"],
  ["card", "var(--background)", "superfície = fundo"],
  ["card-foreground", "var(--color)", ""],
  ["popover", "var(--background)", ""],
  ["popover-foreground", "var(--color)", ""],
  ["primary", "var(--interactive)", "ação primária (blue-warm-vivid-70 = #1351b4)"],
  ["primary-foreground", "var(--background)", "texto sobre primária"],
  ["secondary", "var(--gray-10)", "neutro de apoio"],
  ["secondary-foreground", "var(--color)", ""],
  ["muted", "var(--gray-5)", ""],
  ["muted-foreground", "var(--gray-60)", ""],
  ["accent", "var(--gray-10)", ""],
  ["accent-foreground", "var(--color)", ""],
  ["destructive", "var(--danger)", "perigo (red-vivid-50)"],
  ["destructive-foreground", "var(--background)", ""],
  ["border", "var(--border-color)", "bordas (gray-20)"],
  ["input", "var(--border-color)", ""],
  ["ring", "var(--focus-color)", "foco (gold-vivid-40, dourado)"],
];

// Mapeamentos @theme inline → geram utilitários Tailwind v4 lastreados nos tokens
// (bg-primary, text-foreground, rounded-*, font-sans...). Tornam o arquivo
// autossuficiente mesmo em projeto que não rodou `shadcn init`.
const THEME_INLINE = [
  ["--font-sans", "var(--font-family-base)"],
  ["--color-background", "var(--background)"],
  ["--color-foreground", "var(--foreground)"],
  ["--color-card", "var(--card)"],
  ["--color-card-foreground", "var(--card-foreground)"],
  ["--color-popover", "var(--popover)"],
  ["--color-popover-foreground", "var(--popover-foreground)"],
  ["--color-primary", "var(--primary)"],
  ["--color-primary-foreground", "var(--primary-foreground)"],
  ["--color-secondary", "var(--secondary)"],
  ["--color-secondary-foreground", "var(--secondary-foreground)"],
  ["--color-muted", "var(--muted)"],
  ["--color-muted-foreground", "var(--muted-foreground)"],
  ["--color-accent", "var(--accent)"],
  ["--color-accent-foreground", "var(--accent-foreground)"],
  ["--color-destructive", "var(--destructive)"],
  ["--color-destructive-foreground", "var(--destructive-foreground)"],
  ["--color-border", "var(--border)"],
  ["--color-input", "var(--input)"],
  ["--color-ring", "var(--ring)"],
  ["--radius-sm", "calc(var(--radius) - 2px)"],
  ["--radius-md", "var(--radius)"],
  ["--radius-lg", "calc(var(--radius) + 4px)"],
];

// ---------------------------------------------------------------------------
// 2.4. Papéis tipográficos (h1–h6 + p) — transcrição fiel do `core.css` do DS.
//
// Por que aqui e não num componente <Heading>: o gov.br entrega tipografia como
// CSS DE ELEMENTO, não como componente. Quem instala este registry escreve
// `<h1>` normal e recebe o papel certo — o que preserva a hierarquia semântica
// (nível de cabeçalho é decisão de estrutura, nunca de aparência). As classes
// `.h1`–`.h6` existem para o caso "precisa parecer h2 mas o nível correto é h3",
// que é justamente como se corrige um salto de nível sem quebrar a a11y.
//
// Conferido contra o UIKIT do Figma (nó 20:824, componente `font-type`): a
// coluna "4col" do Figma é o retrato (< 576px) e a coluna larga é o ≥ 576px.
// Toda medida abaixo é `var(--token)`; nenhum literal — exceto o breakpoint,
// que media query não aceita em `var()` (mesmo 576px já usado nos componentes).
const TYPO_BREAKPOINT = "576px";

// [seletor, { propriedade: token }] para o retrato (mobile-first, sem media).
const TYPO_ROLES_BASE = [
  ["p", {
    color: "var(--color)",
    "font-size": "var(--font-size-scale-base)",
    "font-weight": "var(--font-weight-regular)",
    "line-height": "var(--font-line-height-medium)",
    "margin-top": "0",
    "margin-bottom": "var(--spacing-scale-2x)",
  }],
  ["h1, .h1", {
    color: "var(--color)",
    "font-size": "var(--font-size-scale-up-04)",
    "font-weight": "var(--font-weight-medium)",
    "line-height": "var(--font-line-height-low)",
    "margin-top": "0",
    "margin-bottom": "var(--spacing-scale-2xh)",
  }],
  ["h2, .h2", {
    color: "var(--color)",
    "font-size": "var(--font-size-scale-up-03)",
    "font-weight": "var(--font-weight-semi-bold)",
    "line-height": "var(--font-line-height-low)",
    "margin-top": "var(--spacing-scale-3xh)",
    "margin-bottom": "var(--spacing-scale-2xh)",
    "padding-bottom": "var(--spacing-scale-2xh)",
  }],
  ["h3, .h3", {
    color: "var(--color)",
    "font-size": "var(--font-size-scale-up-02)",
    "font-weight": "var(--font-weight-bold)",
    "line-height": "var(--font-line-height-low)",
    "margin-top": "var(--spacing-scale-3xh)",
    "margin-bottom": "var(--spacing-scale-2xh)",
  }],
  ["h4, .h4", {
    color: "var(--color)",
    "font-size": "var(--font-size-scale-up-01)",
    "font-weight": "var(--font-weight-bold)",
    "line-height": "var(--font-line-height-low)",
    "margin-top": "var(--spacing-scale-2x)",
    "margin-bottom": "var(--spacing-scale-2xh)",
  }],
  ["h5, .h5", {
    color: "var(--color)",
    "font-size": "var(--font-size-scale-base)",
    "font-weight": "var(--font-weight-extra-bold)",
    "line-height": "var(--font-line-height-low)",
    "margin-top": "var(--spacing-scale-2x)",
    "margin-bottom": "var(--spacing-scale-2x)",
    "padding-bottom": "var(--spacing-scale-base)",
    "text-transform": "uppercase",
  }],
  ["h6, .h6", {
    color: "var(--color)",
    "font-size": "var(--font-size-scale-down-01)",
    "font-weight": "var(--font-weight-extra-bold)",
    "line-height": "var(--font-line-height-low)",
    "margin-top": "var(--spacing-scale-2x)",
    "margin-bottom": "var(--spacing-scale-2x)",
    "padding-bottom": "var(--spacing-scale-base)",
    "text-transform": "uppercase",
  }],
];

// Só o que muda a partir de --grid-breakpoint-sm (576px).
const TYPO_ROLES_WIDE = [
  ["h1, .h1", {
    "font-size": "var(--font-size-scale-up-06)",
    "font-weight": "var(--font-weight-light)",
    "margin-bottom": "var(--spacing-scale-4x)",
  }],
  ["h2, .h2", {
    "font-size": "var(--font-size-scale-up-05)",
    "font-weight": "var(--font-weight-regular)",
  }],
  ["h3, .h3", {
    "font-size": "var(--font-size-scale-up-04)",
    "font-weight": "var(--font-weight-medium)",
  }],
  ["h4, .h4", {
    "font-size": "var(--font-size-scale-up-03)",
    "font-weight": "var(--font-weight-semi-bold)",
    "margin-top": "var(--spacing-scale-3xh)",
  }],
  ["h5, .h5", {
    "font-size": "var(--font-size-scale-up-02)",
    "font-weight": "var(--font-weight-bold)",
    "margin-top": "var(--spacing-scale-3xh)",
  }],
  ["h6, .h6", {
    "font-size": "var(--font-size-scale-up-01)",
    "font-weight": "var(--font-weight-extra-bold)",
    "margin-top": "var(--spacing-scale-3xh)",
  }],
];

/** Serializa [seletor, decls] em CSS com a indentação dada. */
function typoRulesCss(roles, indent) {
  return roles
    .map(([sel, decls]) => {
      const body = Object.entries(decls)
        .map(([p, v]) => `${indent}  ${p}: ${v};`)
        .join("\n");
      return `${indent}${sel} {\n${body}\n${indent}}`;
    })
    .join("\n");
}

// ---------------------------------------------------------------------------
// 2.5. Gera os @font-face da Rawline a partir dos .woff2 hospedados.
//      Nome de arquivo: rawline-<peso>[i].woff2 (ex.: rawline-700i.woff2).
// ---------------------------------------------------------------------------
function buildFontFaces() {
  let files;
  try {
    files = readdirSync(FONTS_DIR).filter((f) => f.endsWith(".woff2"));
  } catch {
    files = [];
  }
  if (files.length === 0) {
    return { css: "", count: 0 };
  }
  files.sort();
  const faces = files.map((file) => {
    const m = file.match(/^rawline-(\d{3})(i)?\.woff2$/);
    if (!m) throw new Error(`Nome de fonte inesperado: ${file}`);
    const weight = m[1];
    const style = m[2] ? "italic" : "normal";
    return (
      `@font-face {\n` +
      `  font-family: "Rawline";\n` +
      `  font-style: ${style};\n` +
      `  font-weight: ${weight};\n` +
      `  font-display: swap;\n` +
      `  src: url("${FONTS_BASE_URL}/${file}") format("woff2");\n` +
      `}`
    );
  });
  return { css: faces.join("\n"), count: faces.length };
}

// ---------------------------------------------------------------------------
// 3. Monta o CSS do tema.
// ---------------------------------------------------------------------------
function buildThemeCss(tokens, coreVersion, fontFacesCss) {
  const header =
    `/* ---------------------------------------------------------------------\n` +
    ` * Tema gov.br para shadcn/ui — GERADO, NÃO EDITAR À MÃO.\n` +
    ` * Fonte: @govbr-ds/core@${coreVersion} · dist/core-tokens.min.css\n` +
    ` * Gerador: scripts/generate-theme.mjs · Geração ${THEME_GENERATION}\n` +
    ` * O core-tokens decide TOKEN; a ponte shadcn é curada (só var()).\n` +
    ` * ------------------------------------------------------------------- */\n`;

  const rootTokens = tokens.map(([n, v]) => `  --${n}: ${v};`).join("\n");
  const bridge = SHADCN_BRIDGE.map(
    ([n, v, note]) => `  --${n}: ${v};${note ? ` /* ${note} */` : ""}`
  ).join("\n");
  const themeInline = THEME_INLINE.map(([n, v]) => `  ${n}: ${v};`).join("\n");

  const fonts = fontFacesCss
    ? `\n/* === Fonte Rawline (OFL) — hospedada em ${FONTS_BASE_URL} === */\n` +
      fontFacesCss +
      `\n`
    : `\n/* Rawline (@font-face) ainda não gerada — ver public/fonts/rawline/ */\n`;

  return (
    header +
    fonts +
    `\n:root {\n` +
    `  /* Marcadores de proveniência */\n` +
    `  --govbr-core-version: "${coreVersion}";\n` +
    `  --govbr-theme-generation: "${THEME_GENERATION}";\n\n` +
    `  /* === Tokens canônicos gov.br (@govbr-ds/core) === */\n` +
    rootTokens +
    `\n\n  /* === Ponte semântica shadcn ← gov.br (curada) === */\n` +
    bridge +
    `\n}\n\n` +
    `/* Utilitários Tailwind v4 lastreados nos tokens */\n` +
    `@theme inline {\n` +
    themeInline +
    `\n}\n\n` +
    `/* Corpo do texto: reproduz o \`body\` do @govbr-ds/core (core.css). Os três\n` +
    ` * aliases contextuais (--font-size/--font-weight/--line-height) são os\n` +
    ` * nomes que o DS lê nos componentes; sem eles, quem escrever\n` +
    ` * \`var(--font-weight)\` cai em declaração inválida. Sem as três\n` +
    ` * propriedades, o texto herda 16px/1.5 do navegador em vez dos\n` +
    ` * 14px/1.45 da escala gov.br. */\n` +
    `@layer base {\n` +
    `  body {\n` +
    `    --font-size: var(--font-size-scale-base);\n` +
    `    --font-weight: var(--font-weight-regular);\n` +
    `    --line-height: var(--font-line-height-medium);\n` +
    `    font-family: var(--font-family-base);\n` +
    `    font-size: var(--font-size);\n` +
    `    font-weight: var(--font-weight);\n` +
    `    line-height: var(--line-height);\n` +
    `    color: var(--color);\n` +
    `    background-color: var(--background);\n` +
    `  }\n\n` +
    `  /* Papéis tipográficos do gov.br (UIKIT nó 20:824 = core.css). Ficam em\n` +
    `   * \`@layer base\` de propósito: qualquer utilitário Tailwind do consumidor\n` +
    `   * sobrescreve sem precisar de !important. */\n` +
    typoRulesCss(TYPO_ROLES_BASE, "  ") +
    `\n\n  @media (min-width: ${TYPO_BREAKPOINT}) {\n` +
    typoRulesCss(TYPO_ROLES_WIDE, "    ") +
    `\n  }\n` +
    `}\n`
  );
}

// ---------------------------------------------------------------------------
// 4. Executa: escreve o CSS e faz upsert do item em registry.json.
// ---------------------------------------------------------------------------
function main() {
  const css = readFileSync(CORE_TOKENS, "utf8");
  const coreVersion = JSON.parse(readFileSync(CORE_PKG, "utf8")).version;
  const tokens = extractGovbrTokens(css);
  if (tokens.length === 0) {
    throw new Error("Nenhum token extraído de core-tokens.min.css — abortando.");
  }

  const { css: fontFacesCss, count: fontCount } = buildFontFaces();

  mkdirSync(THEME_DIR, { recursive: true });
  writeFileSync(THEME_CSS, buildThemeCss(tokens, coreVersion, fontFacesCss), "utf8");

  const themeItem = {
    name: "theme",
    type: "registry:theme",
    title: "Tema gov.br",
    description:
      `Tokens do Design System gov.br (@govbr-ds/core@${coreVersion}) como tema ` +
      `shadcn/ui: camada canônica completa + ponte semântica + utilitários ` +
      `Tailwind v4. Geração ${THEME_GENERATION}. Gerado por scripts/generate-theme.mjs.`,
    files: [
      { path: THEME_CSS_REL, type: "registry:file", target: THEME_TARGET },
    ],
  };

  const registry = JSON.parse(readFileSync(REGISTRY_JSON, "utf8"));
  const items = registry.items ?? [];
  const idx = items.findIndex((it) => it.name === "theme");
  if (idx >= 0) items[idx] = themeItem;
  else items.unshift(themeItem);
  registry.items = items;
  writeFileSync(REGISTRY_JSON, JSON.stringify(registry, null, 2) + "\n", "utf8");

  console.log(
    `[generate-theme] OK: ${tokens.length} tokens gov.br + ` +
      `${SHADCN_BRIDGE.length} pontes + ${fontCount} @font-face Rawline → ` +
      `${THEME_CSS_REL} + item "theme" ` +
      `(core ${coreVersion}, geração ${THEME_GENERATION}).`
  );
}

main();
