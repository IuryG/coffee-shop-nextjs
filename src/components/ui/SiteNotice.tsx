/**
 * Aviso de peça de portfólio.
 *
 * A marca Coffee não existe: os produtos, os preços em R$, as unidades em São
 * Paulo e os depoimentos foram escritos para a demonstração. Isso estava só no
 * README, que não acompanha o link — então o aviso chega aqui, antes da
 * primeira dobra.
 *
 * Mora dentro da `Navbar`, acima da linha do menu: some junto com a barra ao
 * rolar, em vez de cobrir o conteúdo o resto da página inteira. Um tom abaixo
 * do marrom da barra, para ler como faixa separada sem sair da paleta.
 */
export function SiteNotice() {
  return (
    <div
      role="note"
      className="flex flex-wrap items-center justify-center gap-x-[0.875rem] gap-y-[0.375rem] bg-brown-deep px-5 py-[0.625rem] text-center tb:px-10 dt:px-20"
    >
      <strong className="font-heading text-[1rem] font-medium uppercase leading-none tracking-[0.18em] text-gold">
        Peça de portfólio
      </strong>
      <span className="font-body text-[1.125rem] leading-[1.45] text-cream/80">
        A marca Coffee não existe — produtos, preços, unidades e depoimentos são
        fictícios. Esta página é uma demonstração de trabalho.
      </span>
    </div>
  );
}
