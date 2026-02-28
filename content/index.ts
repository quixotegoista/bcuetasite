/**
 * ═══════════════════════════════════════════════════════
 *  GLASS SENTENCE — ARQUIVO DE CONTEÚDO
 *  Edite os textos do site aqui, tudo em um só lugar.
 * ═══════════════════════════════════════════════════════
 */

// ─── META / SEO ───────────────────────────────────────
export const META = {
  title: "Glass Sentence - In-Dev",
  description:
    "Acesse o site para mais informações.",
};

// ─── HERO (seção principal) ───────────────────────────
export const HERO = {
  tag: "In-Dev",
  title: {
    line1: "Glass",
    line2: "Sentence",
  },
  subtitle:
    "Uma visual novel sobre fragmentos de memória, identidade e as verdades que preferimos esquecer.",
  cta: "Baixar",
};

// ─── SOBRE O JOGO ─────────────────────────────────────
export const GAME_INFO = {
  sectionNumber: "01",
  sectionTitle: "Sobre o Jogo",
  features: [
    {
      title: "Mistério",
      text: "A narrativa se constrói em camadas. Detalhes aparentemente simples carregam peso, e as respostas raramente vêm de forma direta.",
    },
    {
      title: "Humor",
      text: "Entre tensões e silêncios, há espaço para ironia e situações desconcertantes. O humor surge com naturalidade, sem quebrar o tom da obra.",
    },
    {
      title: "Escolhas",
      text: "As decisões não existem apenas para variar diálogos. Elas alteram perspectivas, revelam nuances e influenciam o desdobrar dos acontecimentos.",
    },
    {
      title: "Visual Novel",
      text: "Uma experiência narrativa centrada em atmosfera, ritmo e construção de personagens. Leitura atenta e envolvimento são parte essencial da jornada.",
    },
  ],
};

// ─── LANÇAMENTOS / ROADMAP ────────────────────────────
export const ROADMAP = {
  sectionNumber: "02",
  sectionTitle: "Lançamentos",
  footerNote:
    "O ciclo de lançamento segue esse modelo: versão oficial seguida de preview do próximo capítulo.",
  steps: [
    {
      label: "Atual",
      title: "Beta Pública",
      text: "Uma versão preliminar está disponível para download. Ela representa um estágio inicial do desenvolvimento e serve como uma amostra do projeto.",
      active: true,
    },
    {
      label: "Próximo",
      title: "Capítulo 1",
      text: "O primeiro capítulo completo trará a experiência integral de Glass Sentence, com narrativa, sistemas e qualidade visual finalizados.",
      active: false,
    },
    {
      label: "Em seguida",
      title: "Preview do Capítulo Seguinte",
      text: "Após cada lançamento oficial, uma preview antecipada do próximo capítulo será disponibilizada. Esse ciclo se repetirá ao longo de todo o desenvolvimento.",
      active: false,
    },
  ],
};

// ─── DOWNLOAD ─────────────────────────────────────────
export const DOWNLOAD_SECTION = {
  sectionNumber: "03",
  sectionTitle: "Download",
  subtitle: "Disponível para download. Selecione sua plataforma e comece a jogar.",
  ctaLabel: "Baixar o jogo",
};

export const DOWNLOAD_PAGE = {
  title: "Download",
  subtitle: "Selecione sua plataforma para iniciar o download.",
  backLabel: "Voltar",
  backToPlatformsLabel: "Voltar para plataformas",
  mobile: {
    label: "Celular",
    platform: "Android",
    ctaLabel: "Baixar Beta",
    requirements: "Requer Android 8.0+",
    // Troque o link abaixo pelo APK mais recente
    apkUrl:
      "https://pub-c962a5546529475aa7c0c9951a991bf0.r2.dev/com.penal.prototipo-1.0-1771978381-release.apk",
    warning: {
      title: "Aviso",
      text: "Esta build representa uma fase inicial do desenvolvimento. O jogo evoluiu consideravelmente desde esta versão e não reflete a qualidade do produto final.",
    },
  },
  pc: {
    label: "PC",
    platform: "Windows",
    unavailableLabel: "Indisponível",
    unavailableText:
      "No momento, a versão beta está disponível exclusivamente para Android. A versão para Windows será lançada junto ao Capítulo 1.",
  },
};

// ─── SNEAK PEEKS ──────────────────────────────────────
export const SNEAK_PEEKS_PAGE = {
  title: "Sneak Peeks",
  subtitle: "Prévias de coisas por vir.",
  backLabel: "Voltar",
  emptyMessage: "Nenhuma prévia disponível ainda.",
  shareTooltip: "Copiar link",
  shareCopied: "Link copiado!",
  // Texto discreto que aparece no rodapé da página principal
  footerLinkLabel: "Sneak Peeks",
};

// ─── RODAPÉ ───────────────────────────────────────────
export const FOOTER = {
  title: "Glass Sentence",
  subtitle: "Uma visual novel de mistério, humor e memórias fragmentadas.",
};
