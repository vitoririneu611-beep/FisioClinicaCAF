/**
 * CONFIGURAÇÃO CENTRAL DA FISIOCLINICA
 * -------------------------------------------------------------------------
 * Atualize os campos marcados com "PENDENTE DE CONFIRMAÇÃO" assim que
 * a clínica confirmar os dados oficiais antes da publicação definitiva.
 */

export interface ClinicService {
  id: string;
  name: string;
  description: string;
  image?: string;
  imageAlt?: string;
  icon: 'hand-heart' | 'clipboard-check' | 'activity' | 'bone' | 'shield-plus' | 'brain' | 'dumbbell' | 'sparkles';
  confirmed: boolean;
  featured?: boolean;
  whatsappContext: string;
}

export interface BusinessHourItem {
  day: string;
  shortDay: string;
  hours: string;
  confirmed: boolean;
}

export interface TestimonialItem {
  id: string;
  author: string;
  roleOrContext: string;
  quote: string;
  date: string;
  authorized: boolean;
}

export const CLINIC_IMAGES = {
  hero: '/src/assets/images/hero_physiotherapy_1798138209688.jpg',
  about: '/src/assets/images/about_clinic_interior_1798138209750.jpg',
  servicePhysiotherapy: '/src/assets/images/service_physiotherapy_1798138211681.jpg',
  serviceAssessment: '/src/assets/images/service_assessment_1798138212728.jpg',
  serviceRehabilitation: '/src/assets/images/service_rehabilitation_1798138211505.jpg',
  galleryEquipment: '/src/assets/images/gallery_equipment_1798138211341.jpg',
} as const;

export const CLINIC_CONFIG = {
  brandName: 'FISIOCLINICA',
  displayName: 'Fisioclinica',
  tagline: 'Movimento, cuidado e qualidade de vida.',
  locationLabel: 'Fisioterapia em Cafelândia – PR.',

  /**
   * WHATSAPP OFICIAL — ÚNICA VARIÁVEL DE CONFIGURAÇÃO
   * Insira apenas números com DDI + DDD + número (ex.: "5545999999999").
   * Enquanto estiver vazio (""), os botões abrem um modal orientativo
   * com a mensagem pronta para cópia, evitando números não confirmados.
   */
  whatsappNumber: '' as string,
  whatsappPlaceholderLabel: '[INSERIR WHATSAPP CONFIRMADO DA CLÍNICA]',

  /**
   * TELEFONE FIXO / COMERCIAL — PENDENTE DE CONFIRMAÇÃO
   * Ex.: phoneDisplay: "(45) 3241-0000", phoneHref: "4532410000"
   */
  phoneDisplay: '' as string,
  phoneHref: '' as string,
  phonePlaceholderLabel: '[INSERIR TELEFONE CONFIRMADO]',

  /**
   * MENSAGEM AUTOMÁTICA PADRÃO PARA O WHATSAPP
   */
  defaultWhatsappMessage:
    'Olá! Encontrei a Fisioclinica pelo site e gostaria de informações sobre agendamento de uma avaliação fisioterapêutica. Poderiam me ajudar?',

  /**
   * ENDEREÇO CONFIRMADO
   */
  address: {
    street: 'Avenida Desembargador Munhoz de Mello, 555',
    neighborhood: 'Centro',
    cityState: 'Cafelândia – PR',
    postalCode: 'CEP 85415-000',
    fullFormatted:
      'Avenida Desembargador Munhoz de Mello, 555 · Centro · Cafelândia – PR · CEP 85415-000',
  },

  /**
   * LINKS DO GOOGLE MAPS E AVALIAÇÕES
   */
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Fisioclinica+Av+Desembargador+Munhoz+de+Mello+555+Cafel%C3%A2ndia+PR',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Avenida+Desembargador+Munhoz+de+Mello+555,+Centro,+Cafel%C3%A2ndia+-+PR,+85415-000&t=&z=16&ie=UTF8&iwloc=&output=embed',

  googleRating: {
    score: '5,0',
    count: 1,
    countLabel: '1 avaliação',
    note: 'Conforme informação pública fornecida.',
    reviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Fisioclinica+Av+Desembargador+Munhoz+de+Mello+555+Cafel%C3%A2ndia+PR',
  },

  /**
   * E-MAIL DE CONTATO E ENCARREGADO DE DADOS (LGPD) — OPCIONAL / PENDENTE
   */
  privacyContactLabel: 'Recepção da Fisioclinica (presencialmente ou pelo canal oficial de atendimento)',

  /**
   * HORÁRIOS DE ATENDIMENTO — PENDENTE DE CONFIRMAÇÃO
   * Altere "hours" e defina "confirmed: true" após validação pela clínica.
   */
  businessHoursNote:
    'Os horários definitivos de funcionamento estão sendo confirmados pela clínica. Consulte a recepção antes de sua visita.',
  businessHours: [
    { day: 'Segunda-feira', shortDay: 'Seg', hours: 'A confirmar', confirmed: false },
    { day: 'Terça-feira', shortDay: 'Ter', hours: 'A confirmar', confirmed: false },
    { day: 'Quarta-feira', shortDay: 'Qua', hours: 'A confirmar', confirmed: false },
    { day: 'Quinta-feira', shortDay: 'Qui', hours: 'A confirmar', confirmed: false },
    { day: 'Sexta-feira', shortDay: 'Sex', hours: 'A confirmar', confirmed: false },
    { day: 'Sábado', shortDay: 'Sáb', hours: 'A confirmar', confirmed: false },
    { day: 'Domingo', shortDay: 'Dom', hours: 'A confirmar', confirmed: false },
  ] as BusinessHourItem[],

  /**
   * SERVIÇOS CONFIRMADOS + ESPAÇOS PREPARADOS (OCULTOS ATÉ CONFIRMAÇÃO)
   * As especialidades com confirmed: false NÃO são exibidas no site.
   */
  services: [
    {
      id: 'fisioterapia',
      name: 'Fisioterapia',
      description:
        'Acompanhamento fisioterapêutico voltado à atenção às necessidades de movimento, funcionalidade e bem-estar no dia a dia, sempre conduzido de forma individualizada e responsável.',
      image: CLINIC_IMAGES.servicePhysiotherapy,
      imageAlt: 'Imagem ilustrativa de atendimento fisioterapêutico em ambiente clínico',
      icon: 'hand-heart',
      confirmed: true,
      featured: true,
      whatsappContext: 'atendimento de Fisioterapia',
    },
    {
      id: 'avaliacao-fisioterapeutica',
      name: 'Avaliação fisioterapêutica',
      description:
        'Primeiro encontro dedicado a ouvir suas queixas, observar padrões de movimento e alinhar orientações para a definição do plano de acompanhamento adequado.',
      image: CLINIC_IMAGES.serviceAssessment,
      imageAlt: 'Imagem ilustrativa de consulta inicial de avaliação fisioterapêutica',
      icon: 'clipboard-check',
      confirmed: true,
      whatsappContext: 'agendamento de Avaliação Fisioterapêutica',
    },
    {
      id: 'reabilitacao-fisica',
      name: 'Reabilitação física',
      description:
        'Apoio progressivo com exercícios orientados e acompanhamento profissional, respeitando o ritmo de cada pessoa na busca por autonomia e qualidade de vida.',
      image: CLINIC_IMAGES.serviceRehabilitation,
      imageAlt: 'Imagem ilustrativa de exercício orientado de reabilitação física',
      icon: 'activity',
      confirmed: true,
      whatsappContext: 'atendimento de Reabilitação Física',
    },
    // Especialidades futuras — permanecem OCULTAS até confirmação da clínica
    {
      id: 'fisioterapia-ortopedica',
      name: 'Fisioterapia ortopédica',
      description:
        'Atendimento voltado ao cuidado musculoesquelético mediante avaliação profissional individualizada.',
      icon: 'bone',
      confirmed: false,
      whatsappContext: 'Fisioterapia Ortopédica',
    },
    {
      id: 'fisioterapia-traumatologica',
      name: 'Fisioterapia traumatológica',
      description:
        'Acompanhamento funcional direcionado a demandas decorrentes de traumas e lesões.',
      icon: 'shield-plus',
      confirmed: false,
      whatsappContext: 'Fisioterapia Traumatológica',
    },
    {
      id: 'fisioterapia-neurologica',
      name: 'Fisioterapia neurológica',
      description:
        'Atenção fisioterapêutica voltada ao suporte motor e à funcionalidade em condições neurológicas.',
      icon: 'brain',
      confirmed: false,
      whatsappContext: 'Fisioterapia Neurológica',
    },
    {
      id: 'fisioterapia-esportiva',
      name: 'Fisioterapia esportiva',
      description:
        'Acompanhamento do movimento e orientação preventiva para praticantes de atividades físicas.',
      icon: 'dumbbell',
      confirmed: false,
      whatsappContext: 'Fisioterapia Esportiva',
    },
    {
      id: 'pilates-terapeutico',
      name: 'Pilates terapêutico',
      description:
        'Prática orientada de exercícios com foco em controle corporal, mobilidade e consciência postural.',
      icon: 'sparkles',
      confirmed: false,
      whatsappContext: 'Pilates Terapêutico',
    },
  ] as ClinicService[],

  /**
   * ESPAÇO PREPARADO PARA DEPOIMENTOS REAIS AUTORIZADOS
   * Nenhum depoimento fictício é exibido. Insira somente com autorização formal.
   */
  testimonials: [] as TestimonialItem[],
} as const;

export function getConfirmedServices(): ClinicService[] {
  return CLINIC_CONFIG.services.filter((service) => service.confirmed);
}

export function getAuthorizedTestimonials(): TestimonialItem[] {
  return CLINIC_CONFIG.testimonials.filter((item) => item.authorized);
}

export function isWhatsappConfigured(): boolean {
  return CLINIC_CONFIG.whatsappNumber.replace(/\D/g, '').length >= 10;
}

export function isPhoneConfigured(): boolean {
  return CLINIC_CONFIG.phoneHref.replace(/\D/g, '').length >= 8;
}

export function buildWhatsappMessage(customContext?: string): string {
  if (!customContext) {
    return CLINIC_CONFIG.defaultWhatsappMessage;
  }
  return `Olá! Encontrei a Fisioclinica pelo site e gostaria de informações sobre ${customContext}. Poderiam me ajudar?`;
}

export function buildWhatsappUrl(customContext?: string): string | null {
  const digits = CLINIC_CONFIG.whatsappNumber.replace(/\D/g, '');
  if (digits.length < 10) {
    return null;
  }
  const message = buildWhatsappMessage(customContext);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildPhoneUrl(): string | null {
  const digits = CLINIC_CONFIG.phoneHref.replace(/\D/g, '');
  if (digits.length < 8) {
    return null;
  }
  return `tel:+55${digits.startsWith('55') ? digits.slice(2) : digits}`;
}

export const GALLERY_ITEMS = [
  {
    id: 'clinica-atendimento',
    src: CLINIC_IMAGES.hero,
    title: 'Atendimento orientado',
    caption: 'Acompanhamento individualizado com foco na execução segura dos movimentos.',
    alt: 'Imagem ilustrativa de fisioterapeuta auxiliando paciente em exercício com faixa elástica',
    span: 'md:col-span-7 md:row-span-2',
    aspect: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    id: 'espaco-clinico',
    src: CLINIC_IMAGES.about,
    title: 'Ambiente acolhedor',
    caption: 'Conceito de espaço clínico iluminado, organizado e tranquilo.',
    alt: 'Imagem ilustrativa de sala clínica de fisioterapia com luz natural e acabamentos em madeira clara',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'equipamentos',
    src: CLINIC_IMAGES.galleryEquipment,
    title: 'Recursos de apoio ao movimento',
    caption: 'Elementos utilizados em práticas educativas e sessões de reabilitação física.',
    alt: 'Imagem ilustrativa de equipamentos de fisioterapia e reabilitação em sala minimalista',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'avaliacao-inicial',
    src: CLINIC_IMAGES.serviceAssessment,
    title: 'Escuta e avaliação',
    caption: 'Momento inicial dedicado a compreender as necessidades de cada pessoa.',
    alt: 'Imagem ilustrativa de fisioterapeuta realizando avaliação inicial com paciente',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'cuidado-manual',
    src: CLINIC_IMAGES.servicePhysiotherapy,
    title: 'Cuidado atento',
    caption: 'Técnicas fisioterapêuticas aplicadas com responsabilidade e respeito ao paciente.',
    alt: 'Imagem ilustrativa de cuidado fisioterapêutico manual na região dos ombros',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'exercicios-guiados',
    src: CLINIC_IMAGES.serviceRehabilitation,
    title: 'Exercícios orientados',
    caption: 'Movimentos acompanhados de perto para favorecer equilíbrio e mobilidade.',
    alt: 'Imagem ilustrativa de exercício de equilíbrio supervisionado por fisioterapeuta',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
  },
] as const;

export const FAQ_ITEMS = [
  {
    id: 'agendar',
    question: 'Como faço para agendar uma avaliação?',
    answer:
      'Você pode iniciar o atendimento entrando em contato com nossa equipe pelo WhatsApp ou telefone oficial da clínica. Por lá, confirmamos a disponibilidade de horários e passamos todas as orientações para sua primeira avaliação fisioterapêutica.',
  },
  {
    id: 'servicos',
    question: 'Quais serviços de fisioterapia são oferecidos?',
    answer:
      'Atualmente destacamos os atendimentos de Fisioterapia, Avaliação fisioterapêutica e Reabilitação física. Caso você procure uma abordagem específica, recomendamos consultar diretamente a recepção para confirmar a disponibilidade atual.',
  },
  {
    id: 'convenios',
    question: 'A clínica atende convênios?',
    answer:
      'As informações sobre planos e convênios atendidos, assim como eventuais condições para atendimento particular ou reembolso, devem ser confirmadas diretamente com a recepção da Fisioclinica antes do agendamento.',
  },
  {
    id: 'horarios',
    question: 'Qual é o horário de funcionamento?',
    answer:
      'Os horários definitivos de atendimento estão em fase de confirmação oficial. Antes de se deslocar até a clínica, entre em contato com nossa equipe para confirmar os dias e horários disponíveis.',
  },
  {
    id: 'encaminhamento',
    question: 'Preciso de encaminhamento para iniciar o atendimento?',
    answer:
      'A necessidade de encaminhamento ou de exames complementares pode variar conforme cada situação ou eventual convênio. Orientamos confirmar essa informação diretamente com a recepção ao agendar sua avaliação.',
  },
  {
    id: 'endereco',
    question: 'Onde fica a Fisioclinica?',
    answer:
      'A Fisioclinica está localizada na Avenida Desembargador Munhoz de Mello, 555, Centro, Cafelândia – PR, CEP 85415-000. Na seção de localização abaixo você encontra o mapa e o atalho para traçar a rota até o local.',
  },
] as const;

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'A clínica', href: '#clinica' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Dúvidas frequentes', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
] as const;
