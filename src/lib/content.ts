/**
 * Todo o texto e os caminhos das imagens ficam aqui, para que as seções
 * permaneçam puramente visuais e possam ser reaproveitadas com outra copy.
 */

export const nav = {
  logo: { src: "/images/logo.png", width: 512, height: 191, alt: "Coffee" },
  links: [
    { label: "SOBRE", href: "#about" },
    { label: "CARDÁPIO", href: "#menu" },
    { label: "UNIDADES", href: "#branch" },
    { label: "BLOG", href: "#blog" },
    { label: "CONTATO", href: "#contact" },
  ],
  cta: { label: "RESERVAR", href: "#branch" },
};

export const hero = {
  title: ["SEU RITUAL", "DIÁRIO DE CAFÉ"],
  bean: {
    left: "/images/bean-left.png",
    right: "/images/bean-right.png",
  },
  band: "/images/hero-band.png",
  cups: {
    side: "/images/hero-cup-side.png",
    center: "/images/hero-cup-center.png",
  },
};

export type AboutPart =
  | { type: "text"; value: string }
  | { type: "image"; src: string; alt: string };

export const about = {
  /** Escrito em blocos para que as imagens-pílula caiam dentro do texto. */
  parts: [
    { type: "text", value: "NA COFFEE, CADA" },
    { type: "image", src: "/images/pill-bean.png", alt: "Grãos de café torrados" },
    {
      type: "text",
      value: "XÍCARA NASCE DE GRÃOS SELECIONADOS. UM BOM CAFÉ É MAIS QUE UM",
    },
    { type: "image", src: "/images/pill-cups.png", alt: "Copos de café para viagem" },
    { type: "text", value: "MOMENTO PARA PAUSAR, CONVERSAR E APROVEITAR A VIDA." },
  ] as AboutPart[],
  image: {
    src: "/images/about-cup.png",
    alt: "Copo de café sobre a palavra CUP",
  },
};

export const menu = {
  heading: ["ENCONTRE SEU", "CAFÉ PERFEITO"],
  cta: { label: "VER CARDÁPIO", href: "#menu" },
  items: [
    { name: "LATTE CLÁSSICO", price: "R$ 16,90", image: "/images/menu-1.png" },
    { name: "ESPRESSO DA CASA", price: "R$ 9,90", image: "/images/menu-2.png" },
    { name: "MACCHIATO DE CARAMELO", price: "R$ 19,90", image: "/images/menu-3.png" },
    { name: "COLD BREW DE BAUNILHA", price: "R$ 18,90", image: "/images/menu-4.png" },
    { name: "MOCHA AVELUDADO", price: "R$ 21,90", image: "/images/menu-5.png" },
    { name: "CAPPUCCINO DE AVELÃ", price: "R$ 18,50", image: "/images/menu-6.png" },
  ],
};

export const whyUs = {
  heading: ["CADA XÍCARA,", "NO PONTO CERTO"],
  background: "/images/choose-bg.png",
  cup: "/images/choose-cup.png",
  left: [
    {
      title: "GRÃOS SELECIONADOS",
      body: "Grãos escolhidos com cuidado para um sabor excepcional em cada xícara.",
    },
    {
      title: "TORRA FRESCA TODO DIA",
      body: "Feito à mão com paixão, entregando sabor intenso em cada gole.",
    },
  ],
  right: [
    {
      title: "BARISTAS EXPERIENTES",
      body: "Preparado na hora do pedido, para o ponto perfeito na xícara.",
    },
    {
      title: "AMBIENTE ACOLHEDOR",
      body: "Um espaço pensado para relaxar, trabalhar ou simplesmente desacelerar.",
    },
  ],
};

export const moment = {
  heading: ["FEITO PARA", "CADA MOMENTO"],
  word: "/images/moment-word.png",
  gallery: [
    { src: "/images/gallery-1.png", alt: "Clientes tomando café perto da janela" },
    { src: "/images/gallery-2.png", alt: "Caderno e espresso sobre a mesa" },
    { src: "/images/gallery-3.png", alt: "Área de estar interna da cafeteria" },
    { src: "/images/gallery-4.png", alt: "Escada em espiral da cafeteria" },
    { src: "/images/gallery-5.png", alt: "Balcão do barista com o quadro do cardápio" },
    { src: "/images/gallery-6.png", alt: "Cliente trabalhando no balcão da cafeteria" },
  ],
};

export const branches = {
  heading: ["ONDE NOS", "ENCONTRAR"],
  items: [
    {
      name: "COFFEE JARDINS",
      image: "/images/branch-1.png",
      address: ["RUA OSCAR FREIRE, 245", "JARDINS, SÃO PAULO – SP"],
      hours: ["SEGUNDA – DOMINGO", "7H – 21H"],
      href: "#branch",
    },
    {
      name: "COFFEE VILA MADALENA",
      image: "/images/branch-2.png",
      address: ["RUA HARMONIA, 742", "VILA MADALENA, SÃO PAULO – SP"],
      hours: ["SEGUNDA – DOMINGO", "6H30 – 22H"],
      href: "#branch",
    },
  ],
};

export const testimonials = {
  heading: ["QUEM PROVA,", "VOLTA SEMPRE"],
  board: "/images/board.png",
  splashLeft: "/images/splash-left.png",
  splashRight: "/images/splash-right.png",
  items: [
    {
      quote:
        "“VIM PELO COLD BREW E FIQUEI PELO ATENDIMENTO. É O ÚNICO LUGAR ONDE ME PERGUNTAM SE EU QUERO O DE SEMPRE — E ACERTAM.”",
      name: "CAMILA RESENDE",
      role: "DESIGNER DE PRODUTO",
    },
    {
      quote:
        "“TRABALHO AQUI DUAS VEZES POR SEMANA. WI-FI QUE NÃO CAI, TOMADA EM TODA MESA E UM ESPRESSO QUE SALVA QUALQUER SEGUNDA-FEIRA.”",
      name: "RAFAEL TORRES",
      role: "DESENVOLVEDOR",
    },
    {
      quote:
        "“O GRÃO MUDA TODA SEMANA E SEMPRE TEM ALGUÉM PRONTO PARA EXPLICAR A TORRA. DÁ PARA SENTIR QUE ELES GOSTAM DO QUE FAZEM.”",
      name: "JULIANA MATOS",
      role: "JORNALISTA",
    },
    {
      quote:
        "“PEÇO PELO APP E O CAFÉ ESTÁ PRONTO QUANDO EU CHEGO. NUNCA ERRARAM MEU PEDIDO — NEM NAS SEXTAS LOTADAS.”",
      name: "BRUNO CAVALCANTE",
      role: "ARQUITETO",
    },
  ],
};

export const faq = {
  heading: ["TUDO O QUE VOCÊ", "PRECISA SABER"],
  items: [
    {
      question: "VOCÊS TÊM PEDIDOS PARA VIAGEM?",
      answer:
        "Sim! Temos pedidos para viagem e retirada rápida para os dias corridos. É só fazer o pedido e levar seu café favorito com você.",
    },
    {
      question: "OS GRÃOS SÃO TORRADOS TODOS OS DIAS?",
      answer:
        "Torramos em pequenos lotes toda manhã, então cada xícara carrega o aroma e a doçura de uma torra fresca.",
    },
    {
      question: "VOCÊS TÊM OPÇÕES VEGANAS E SEM LACTOSE?",
      answer:
        "Sim! Trabalhamos com leites vegetais para atender diferentes preferências. É só escolher entre aveia, amêndoa ou soja.",
    },
    {
      question: "DÁ PARA PEDIR ONLINE PARA RETIRADA OU ENTREGA?",
      answer:
        "Sim! Você pode pedir seu café online para retirada ou entrega. Café fresco onde você estiver, na hora que quiser.",
    },
    {
      question: "TEM WI-FI LIBERADO PARA OS CLIENTES?",
      answer:
        "Todas as unidades têm Wi-Fi rápido e gratuito, além de tomadas em boa parte das mesas — dá para ficar um tempo ou só passar rápido.",
    },
    {
      question: "VOCÊS SERVEM SALGADOS E DOCES?",
      answer:
        "Sim! Todo dia temos uma seleção de pães, doces e salgados frescos. Combine com o seu café favorito para a pausa perfeita.",
    },
  ],
};

export const blog = {
  heading: ["DESCUBRA O", "MUNDO DO CAFÉ"],
  posts: [
    {
      category: "GUIA DE PREPARO",
      date: "18 DE JULHO, 2026",
      title: "DOMINE O MÉTODO COADO PERFEITO EM CASA HOJE MESMO",
      image: "/images/blog-1.png",
      href: "#blog",
    },
    {
      category: "GRÃOS",
      date: "10 DE JULHO, 2026",
      title: "COMO ESCOLHER O GRÃO CERTO PARA O SEU PALADAR",
      image: "/images/blog-2.png",
      href: "#blog",
    },
    {
      category: "GUIA DO CAFÉ",
      date: "03 DE JULHO, 2026",
      title: "ESPRESSO OU LATTE: QUAL É O CERTO PARA VOCÊ HOJE?",
      image: "/images/blog-3.png",
      href: "#blog",
    },
  ],
};

export const footer = {
  band: "/images/footer-band.png",
  cup: "/images/footer-cup.png",
  wordmark: "/images/wordmark.png",
  pages: [
    { label: "SOBRE", href: "#about" },
    { label: "CARDÁPIO", href: "#menu" },
    { label: "UNIDADES", href: "#branch" },
    { label: "BLOG", href: "#blog" },
    { label: "CONTATO", href: "#contact" },
  ],
  socials: [
    { label: "FACEBOOK", href: "#contact" },
    { label: "INSTAGRAM", href: "#contact" },
    { label: "X (TWITTER)", href: "#contact" },
    { label: "TIKTOK", href: "#contact" },
  ],
  copyright: "© 2026 COFFEE. TODOS OS DIREITOS RESERVADOS.",
  legal: [
    { label: "POLÍTICA DE PRIVACIDADE", href: "#contact" },
    { label: "TERMOS E CONDIÇÕES", href: "#contact" },
  ],
};
