/**
 * CONFIGURAÇÕES DA LOJA — BRASA BURGER (PROJETO DEMONSTRATIVO)
 * Substitua os dados fictícios abaixo pelos dados reais do estabelecimento antes de publicar.
 */
export const STORE_CONFIG = {
  name: 'BRASA BURGER',
  displayName: 'Brasa Burger',
  tagline: 'Hamburgueria artesanal preparada na brasa',

  // PLACEHOLDER: Substitua pelo número real de WhatsApp (somente dígitos, com DDI 55 + DDD + número).
  // Exemplo de formato: '5511999999999'
  whatsappNumber: '5500000000000',
  whatsappDisplay: '(00) 00000-0000',

  // Dados demonstrativos de endereço e horário
  address: {
    street: 'Rua das Brasas, 420',
    neighborhood: 'Bairro Exemplo',
    cityState: 'Cidade — SP',
    zip: '00000-000',
    reference: 'Próximo à Praça Central (endereço fictício para demonstração)',
  },

  hours: [
    { days: 'Terça a Quinta', time: '18h00 às 23h00' },
    { days: 'Sexta a Domingo', time: '18h00 às 23h45' },
    { days: 'Segunda-feira', time: 'Fechado' },
  ],

  delivery: {
    pickupEstimate: '20–25 min',
    deliveryEstimate: '35–50 min',
    radius: 'Raio demonstrativo de até 5 km',
    fee: 6.0,
    freeThreshold: 80.0,
  },

  // Links ilustrativos (não apontam para perfis reais)
  socials: [
    { label: 'Instagram', handle: '@brasaburger.demo' },
    { label: 'Facebook', handle: 'fb.com/brasaburger.demo' },
  ],
} as const;

export const HERO_IMAGE = '/src/assets/images/hero_brasa_burger_1798475077955.jpg';
