export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  whatsappText: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface ReasonItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const STUDIO_INFO = {
  name: 'Alex Lima Design Sobrancelha',
  shortName: 'Alex Lima',
  segment: 'Clínica de estética',
  specialty: 'Design de Sobrancelhas',
  address: 'Rua Antônio Ivani Soares Vieira, 24, Boa Viagem, CE, 63870-000',
  addressShort: 'Rua Antônio Ivani Soares Vieira, 24 · Boa Viagem, CE · 63870-000',
  city: 'Boa Viagem, CE',
  phoneDisplay: '(88) 99654-8125',
  phoneHref: 'tel:+5588996548125',
  whatsappHref: 'https://wa.me/5588996548125',
  email: 'alexllima1056@gmail.com',
  emailHref: 'mailto:alexllima1056@gmail.com',
  facebookHref: 'https://www.facebook.com/133361497162538',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Alex%20Lima%20Design%20Sobrancelha%2C%20Rua%20Ant%C3%B4nio%20Ivani%20Soares%20Vieira%2C%2024%2C%20Boa%20Viagem%2C%2063870-000&output=embed',
  mapsExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Alex+Lima+Design+Sobrancelha,+Rua+Ant%C3%B4nio+Ivani+Soares+Vieira,+24,+Boa+Viagem,+63870-000',
} as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_brow_studio_1797257094270.jpg',
  alt: 'Atendimento especializado em design de sobrancelhas em ambiente acolhedor e iluminado',
};

export const ABOUT_IMAGE = {
  src: '/src/assets/images/about_brow_atelier_1797257096463.jpg',
  alt: 'Espaço preparado para design de sobrancelhas com espelho iluminado e instrumentos de precisão',
};

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    id: 'servico-design-personalizado',
    title: 'Design de Sobrancelhas',
    shortTitle: 'Design de Sobrancelhas',
    description:
      'Mapeamento facial personalizado para definir o desenho ideal e valorizar a simetria natural do seu olhar.',
    image: '/src/assets/images/service_brow_mapping_1797257094742.jpg',
    imageAlt: 'Mapeamento facial com paquímetro e pincel fino para design de sobrancelhas',
    whatsappText:
      'Olá! Gostaria de agendar um horário para Design de Sobrancelhas.',
  },
  {
    number: '02',
    id: 'servico-henna',
    title: 'Design com Henna',
    shortTitle: 'Design com Henna',
    description:
      'Preenchimento preciso e sombreamento natural com henna para realçar o contorno e corrigir falhas.',
    image: '/src/assets/images/service_henna_brows_1797257094840.jpg',
    imageAlt: 'Aplicação delicada de henna para definição e preenchimento natural das sobrancelhas',
    whatsappText:
      'Olá! Gostaria de agendar um horário para Design com Henna.',
  },
  {
    number: '03',
    id: 'servico-brow-lamination',
    title: 'Brow Lamination',
    shortTitle: 'Brow Lamination',
    description:
      'Técnica de alinhamento que deixa os fios mais encorpados, disciplinados e com acabamento elegante.',
    image: '/src/assets/images/service_brow_lamination_1797257095441.jpg',
    imageAlt: 'Sobrancelhas alinhadas e estruturadas com técnica de brow lamination',
    whatsappText:
      'Olá! Gostaria de saber mais e agendar Brow Lamination.',
  },
  {
    number: '04',
    id: 'servico-epilacao-cuidados',
    title: 'Epilação Facial e Cuidados',
    shortTitle: 'Epilação Facial e Cuidados',
    description:
      'Remoção delicada dos pelos ao redor do olhar com finalização calmante para manter a pele saudável e macia.',
    image: '/src/assets/images/service_facial_epilation_1797257094931.jpg',
    imageAlt: 'Cuidados suaves com a pele e finalização calmante ao redor das sobrancelhas',
    whatsappText:
      'Olá! Gostaria de agendar Epilação Facial e Cuidados.',
  },
];

export const PROCESS_STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Agendamento',
    description:
      'Entre em contato pelo WhatsApp, telefone ou e-mail para escolher o melhor horário.',
  },
  {
    number: '02',
    title: 'Avaliação',
    description:
      'Analisamos o formato do seu rosto, os fios e suas preferências para criar um desenho personalizado.',
  },
  {
    number: '03',
    title: 'Design e Cuidado',
    description:
      'Realizamos o procedimento com atenção aos detalhes, higiene e cuidado para um acabamento harmônico.',
  },
];

export const WHY_CHOOSE_US: ReasonItem[] = [
  {
    number: '01',
    title: 'Atendimento personalizado',
    description:
      'Entendemos suas necessidades e respeitamos o desenho natural do seu rosto.',
  },
  {
    number: '02',
    title: 'Cuidados de alta qualidade',
    description:
      'Utilizamos produtos selecionados e técnicas precisas para garantir resultados naturais e seguros.',
  },
  {
    number: '03',
    title: 'Ambiente acolhedor',
    description:
      'Nosso espaço foi pensado para fazer você se sentir confortável e tranquila durante todo o atendimento.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Como falar com Alex Lima Design Sobrancelha?',
    answer:
      'Você pode falar com a gente por WhatsApp, telefone (88) 99654-8125 ou e-mail alexllima1056@gmail.com. Respondemos o mais rápido possível.',
  },
  {
    question: 'Onde fica Alex Lima Design Sobrancelha?',
    answer:
      'Estamos em Rua Antônio Ivani Soares Vieira, 24 · Boa Viagem, CE · 63870-000.',
  },
  {
    question: 'Vocês atendem em Boa Viagem?',
    answer:
      'Sim. Nosso espaço fica em Boa Viagem, CE. Entre em contato para confirmar o atendimento e os horários disponíveis.',
  },
  {
    question: 'Como pedir informações ou agendar um horário?',
    answer:
      'É só mandar uma mensagem pelo WhatsApp ou ligar informando qual serviço de design de sobrancelhas você deseja.',
  },
];

export const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
] as const;

export function buildWhatsappUrl(message?: string): string {
  if (!message) return STUDIO_INFO.whatsappHref;
  return `${STUDIO_INFO.whatsappHref}?text=${encodeURIComponent(message)}`;
}
