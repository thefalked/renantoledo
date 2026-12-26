export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export type ProofCredit = {
  id: string;
  label: string;
};

export type PracticeArea = {
  id: string;
  title: string;
  summary: string;
};

export type PathItem = {
  id: string;
  year: string;
  title: string;
  detail: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type PortfolioVideo = {
  id: string;
  youtubeId: string;
  title: string;
  date: string;
  poster?: string;
};

export type Article = {
  title: string;
  authors: string;
  venue: string;
  href: string;
  summary: string;
};

const WHATSAPP_NUMBER = "5567998410556";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const site = {
  name: "Renan Toledo",
  fullName: "Renan Costa Dias de Toledo",
  brand: "Renan Toledo Advogado",
  tagline: "Advogado em Nova Andradina",
  roles: ["OAB/MS 23.015", "Nova Andradina"],
  logoImage: "/photos/renan-logo.png",
  markImage: "/photos/renan-mark.png",
  domain: "renantoledoadv.com",
  domainHref: "https://renantoledoadv.com",
} as const;

export const navItems: NavItem[] = [
  { id: "sobre", label: "Sobre", href: "#sobre" },
  { id: "atuacao", label: "Atuação", href: "#atuacao" },
  { id: "trajetoria", label: "Trajetória", href: "#trajetoria" },
  { id: "producao", label: "Produção", href: "#producao" },
  { id: "contato", label: "Contato", href: "#contato" },
];

export const proofCredits: ProofCredit[] = [
  { id: "oab", label: "OAB/MS 23.015 · Regular" },
  { id: "subsecao", label: "7ª Subseção · Nova Andradina" },
  { id: "jovem", label: "Presidente da Jovem Advocacia" },
  { id: "tempo", label: "Advocacia desde 2018" },
];

export const bio = {
  headline: "Advocacia com sede em Nova Andradina",
  paragraphs: [
    "Renan Costa Dias de Toledo atua como advogado em Nova Andradina. A inscrição na OAB/MS é 23.015, com situação regular na 7ª Subseção.",
    "A formação em Direito foi na Uniesp. A aprovação no XXII Exame de Ordem ocorreu em 2017, ainda no 9º semestre. O exercício da advocacia começou em janeiro de 2018.",
    "A formação complementar inclui pós-graduação em Direito Civil e Empresarial e pós-graduação em Gestão Organizacional e Negócios pela UFMS. Também preside a Subcomissão da Jovem Advocacia da 7ª Subseção.",
  ],
  photos: [
    {
      src: "/photos/retrato-placeholder.png",
      alt: "Espaço reservado para retrato de Renan Toledo",
    },
    {
      src: "/photos/retrato-placeholder-2.png",
      alt: "Espaço reservado para retrato profissional",
    },
    {
      src: "/photos/retrato-placeholder-3.png",
      alt: "Marca provisória de Renan Toledo Advogado",
    },
  ],
} as const;

export const practiceAreas: PracticeArea[] = [
  {
    id: "civil",
    title: "Direito Civil",
    summary: "Relações privadas, contratos e questões patrimoniais do cotidiano.",
  },
  {
    id: "empresarial",
    title: "Direito Empresarial",
    summary: "Orientação jurídica para empresas e para a vida societária.",
  },
  {
    id: "consumidor",
    title: "Direito do Consumidor",
    summary: "Relações de consumo e defesa dos direitos de consumidores.",
  },
  {
    id: "trabalhista",
    title: "Direito Trabalhista",
    summary: "Questões da relação de trabalho e dos direitos trabalhistas.",
  },
  {
    id: "administrativo",
    title: "Direito Administrativo",
    summary: "Demandas que envolvem a administração pública e o particular.",
  },
  {
    id: "medico",
    title: "Direito Médico",
    summary: "Questões jurídicas da prática médica e da relação com o paciente.",
  },
];

export const pathItems: PathItem[] = [
  {
    id: "uniesp",
    year: "Formação",
    title: "Direito na Uniesp",
    detail: "Graduação em Direito na Uniesp.",
  },
  {
    id: "ordem",
    year: "2017",
    title: "XXII Exame de Ordem",
    detail: "Aprovação no exame da OAB ainda no 9º semestre do curso.",
  },
  {
    id: "advocacia",
    year: "2018",
    title: "Início da advocacia",
    detail: "Exercício profissional como advogado desde janeiro de 2018.",
  },
  {
    id: "jovem",
    year: "OAB",
    title: "Jovem Advocacia",
    detail: "Presidência da Subcomissão da Jovem Advocacia da 7ª Subseção, em Nova Andradina.",
  },
  {
    id: "pos",
    year: "Pós",
    title: "Formação complementar",
    detail:
      "Pós-graduação em Direito Civil e Empresarial. Pós-graduação em Gestão Organizacional e Negócios pela UFMS.",
    image: {
      src: "/photos/formacao-complementar.jpg",
      alt: "Renan Toledo em apresentação acadêmica",
      width: 1104,
      height: 760,
    },
  },
];

export const article: Article = {
  title: "Planejamento sucessório em empresas familiares",
  authors: "Renan Costa Dias de Toledo e Fabiano Greter Moreira",
  venue: "Congresso ADM 2026 · Estudos Organizacionais · UFMS",
  href: "https://proceedings.online/adm2026/pdfs/papers/4DNJ.pdf",
  summary:
    "Artigo acadêmico sobre planejamento sucessório em empresas familiares, com afiliação à UFMS.",
};

export const videos = {
  featuredId: "oab-por-todos",
  items: [
    {
      id: "oab-por-todos",
      youtubeId: "7CKms9zziOs",
      title: "OAB por Todos",
      date: "06/08/2021",
      poster: "/photos/oab-por-todos.jpg",
    },
    {
      id: "agosto-lilas",
      youtubeId: "nVFKR6Y1UHk",
      title: "Podcast Agosto Lilás",
      date: "26/08/2025",
    },
  ] satisfies PortfolioVideo[],
} as const;

export const contact = {
  phone: "(67) 99841-0556",
  phoneHref: "tel:+5567998410556",
  instagramHref: "https://www.instagram.com/renantoledo.adv/",
  instagramHandle: "@renantoledo.adv",
  address: "Rua João Teodoro Braga, 1125, Centro, Nova Andradina/MS",
  cep: "CEP 79750-019",
  hours: [
    "Atendimento 24 horas, todos os dias",
    "Consultas de segunda a sexta",
    "Urgências todos os dias",
  ],
  whatsappMessage: "Olá. Gostaria de informações sobre atendimento com Renan Toledo Advogado.",
  notes: ["O contato principal do site é o WhatsApp."],
} as const;

export const contactWhatsAppHref = whatsappUrl(contact.whatsappMessage);
