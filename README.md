# Coffee — Next.js

Peça de portfólio: recriação em Next.js do template Framer
<https://incomplete-project-791847.framer.app>, com fidelidade visual e de
interação ao original (desktop e mobile) e conteúdo em português do Brasil.

**No ar:** https://coffee-shop-six-olive.vercel.app

![Coffee](docs/captura.jpg)

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** (tokens em `@theme`, sem arquivo de config)
- **Motion 13** (`motion/react`, o antigo Framer Motion)
- Fontes via `next/font/google`: **Boldonse** (display), **Oswald** 500 (títulos/UI), **Cabin Condensed** (corpo)

## Idioma e tipografia

O site é em **português do Brasil** (`lang="pt-BR"`). Toda a copy, os `alt` das
imagens e os `aria-label` ficam em `src/lib/content.ts` e nos componentes.

A fonte de interface **deixou de ser a Bayon**: ela só publica os subsets
`khmer` e `latin` e **não traz os glifos acentuados** — em `CARDÁPIO`, `AVELÃ`
ou `VOCÊS` o acento caía numa fonte genérica, mais larga e mais leve que o resto
da palavra (medido a 120px: `A` com caixa 48x83 e 2507 de tinta, contra `Á` com
71x95 e apenas 2063 — mais largo e com menos tinta apesar do acento a mais).
Entrou a **Oswald 500**, que mantém a voz condensada em caixa alta e traz
`latin-ext`: ali o `Á` tem exatamente a mesma largura de base do `A` (54px), só
mais alto. Boldonse e Cabin Condensed já cobriam os acentos e seguem como
estavam.

Texto embutido nas imagens (a faixa de sabores, o wordmark `COFFEE`, a palavra
`CUP` e os copos) continua em inglês — são PNGs do template original. Os nomes
de bebida da faixa são iguais em português, então só o `CUP` destoa.

## Design tokens

Extraídos do site original e declarados em `src/app/globals.css`:

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-brown` | `#49291c` | fundo escuro, texto principal |
| `--color-brown-deep` | `#381a0e` | cards da seção "Cada xícara" |
| `--color-cream` | `#fee8b4` | texto sobre fundo escuro |
| `--color-gold` | `#f9bd03` | botões e destaques |
| `--color-sand` | `#f8f5f1` | fundo de cards claros |

Breakpoints espelham os do original: `tb` 810px, `lg` 1200px, `dt` 1440px
(os padrões do Tailwind foram removidos para evitar escalas concorrentes).

Escala tipográfica (valores do original, antes da escala global abaixo):

| Elemento | 0–809 | 810–1439 | 1440+ |
| --- | --- | --- | --- |
| H1 (Boldonse) | 36 | 64 | 80 |
| Título de seção (Boldonse) | 24 | 36 | 48 |
| Título de card (Oswald) | 20 / 1.3 | 24 / 1.3 | 28 / 1.3 |

### Entrelinha do Boldonse: 1.9, não a do original

O original usa 1.5–1.8 nos títulos, mas **em inglês não há acentos**. No Boldonse
uma maiúscula acentuada sobe **1.565em acima da linha de base** — 0.375em a mais
que uma maiúscula comum — então com entrelinha 1.5 o `Á` da linha de baixo
invadia fisicamente a linha de cima. Não era questão de gosto: a 1.5 a folga era
de −0.065em.

Medidas do Boldonse (em em, a partir da linha de base):

| glifo | acima | abaixo |
| --- | --- | --- |
| `A` | 1.190 | 0 |
| `Á` `É` `Í` | 1.565 | 0 |
| `Ã` | 1.480 | 0 |
| `Ç` | 1.200 | 0.455 |
| `Q` | 1.200 | 0.215 |
| `,` | 0.185 | 0.175 |

Títulos ficaram em **1.9**; o parágrafo do "Sobre" em **2.05**, por ser o único
bloco longo o bastante para empilhar uma vírgula direto sobre um acento
(`COFFEE,` acima de `GRÃOS`), caso em que 1.9 deixava só 0.165em. Com isso a
menor folga da página é de 6.4px em 390px, 9.1px em 1100px e 12.9px em 1440px —
todas positivas.

## Escala global (o "zoom" do site)

Todo tamanho do design é escrito em `rem` — tipografia, espaçamentos, altura
das seções, largura máxima das imagens. Isso deixa **uma única linha** no
`src/app/globals.css` controlando o zoom do site inteiro sem alterar nenhuma
proporção:

```css
html {
  font-size: 80%; /* 100% = escala original do Framer */
}
```

O original roda a 100%, o que num monitor com escala de tela do Windows a 125%
dá a sensação de página ampliada. Está em **80%** a pedido do cliente: o hero
passa de 1032px para 826px de altura (cabe junto com o menu numa tela de 800px)
e a página inteira encurta de ~12.400px para ~9.700px. Suba para 85% ou 87.5% se
quiser um meio-termo, ou 95% para ficar perto do original.

Duas coisas de propósito **não** escalam:

- **Alvos de toque** (`min-h-[44px]`, `size-[44px]`) ficam em px absolutos para nunca cair abaixo de 44px.
- **Breakpoints** continuam em px, então a troca de layout acontece sempre na mesma largura de tela.

Como o valor é uma porcentagem (e não px fixo), ele respeita o tamanho de fonte
padrão do navegador de quem acessa.

> Esta é a única divergência proposital em relação ao original, a pedido do
> cliente. O wordmark "COFFEE" do rodapé também ganhou as mesmas margens laterais
> do resto do site, em vez de sangrar até a borda como no Framer.

## Estrutura

```
src/
  app/            layout (fontes, metadata), page (composição), globals.css
  lib/
    content.ts    todo o texto e os caminhos das imagens
    motion.ts     curvas, variantes e passos de stagger compartilhados
  components/
    motion/       Reveal, SplitReveal  (primitivas de animação)
    ui/           Section, Container, PillButton, SectionHeading, ZoomImage
    sections/     Navbar, Hero, About, MenuSection, WhyUs, MomentGallery,
                  Branches, Testimonials, Faq, Blog, SiteFooter
public/images/    assets do template original
```

## Animações

Todas usam Motion e uma única receita de entrada, medida no site original:
`opacity 0.001 → 1`, `blur(10px) → blur(0)`, `translateY(10px) → 0`.

| Onde | O quê |
| --- | --- |
| Hero (load) | as duas metades do grão de café se abrem como cortina (`x: 0 → ∓103%`, 2.2s, ease-in-out); título entra palavra a palavra; copos sobem em sequência |
| Títulos de seção | `SplitReveal` letra a letra (stagger 28ms) ao entrar na viewport |
| Parágrafo "Sobre" | letra a letra, stagger 12ms, com as imagens-pílula no meio do texto. Cada letra é um `inline-block`, então as letras são agrupadas por palavra num wrapper `inline-block` — sem isso o navegador quebra linha entre quaisquer duas letras e parte palavras ao meio |
| Cards (menu, branch, blog, FAQ) | `Reveal` com stagger de 80ms por posição na linha |
| Hover de card | imagem escala para 1.1 (variante `hover` herdada do card) |
| Hover de botão/link | pill escala 1.05; link muda para dourado |
| Galeria "Feito para cada momento" | seção fixada (`sticky`); as 6 fotos partem empilhadas no centro e viajam até seus slots conforme o scroll (`useScroll` + `useSpring`); a palavra COFFEE aparece no meio do caminho |
| Navbar | visível só acima de 100px de scroll; acima disso some com `opacity 0` + `translateY(-70px)` |
| Depoimentos | carrossel automático (5s), pausa no hover/foco, troca com fade + blur; a partir de 810px a copy é fixada no painel interno da placa (19.1% / 10.4% / 60.4% / 68.3%, medidos no original) e dimensionada em `cqw`, então acompanha a placa ao escalar. Três grãos extras (`CoffeeBean`, SVG) ficam só onde o texto não chega, com flutuação de 7s |
| FAQ | acordeão de item único, altura animada, seta gira 180° |

### `prefers-reduced-motion`

Respeitado em toda parte: `useReducedMotion()` troca cada animação por um fade
curto (ou nenhum), a galeria deixa de ser scroll-driven e vira grade estática,
e `globals.css` neutraliza transições/animações CSS.

## Acessibilidade

- Headings divididos em letras mantêm `aria-label` com o texto completo; os spans são `aria-hidden`.
- Acordeão do FAQ com `<button aria-expanded aria-controls>`.
- Menu mobile com `aria-expanded` / `aria-controls`; todos os alvos de toque ≥ 44px.
- Carrossel marcado como `role="group"` / `aria-roledescription="carousel"` e pausável.
- `:focus-visible` com contorno dourado.

## Responsividade

Verificado sem scroll horizontal em 1440, 1100, 768 e 390px.
Grades caem 3 → 2 → 1 coluna, o menu vira hambúrguer abaixo de 810px e as
imagens-pílula decorativas do parágrafo saem do fluxo no mobile.
