export const salon = {
  name: 'Bueno Beauty',
  tagline: 'Salão de Beleza & Spa',
  phone: '(00) 0000-0000',
  whatsapp: '5500000000000',
  whatsappLabel: '(00) 00000-0000',
  email: 'contato@buenobeauty.com.br',
  address: 'Rua das Flores, 100',
  neighborhood: 'Centro — sua cidade',
}

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/sobre', label: 'Sobre nós' },
  { to: '/servicos', label: 'Serviços' },
  { to: '/profissionais', label: 'Profissionais' },
  { to: '/contato', label: 'Contato' },
]

export function formatBRL(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export type CatalogKind = 'service' | 'product'

export type CatalogItem = {
  id: string
  name: string
  description: string
  price: number
  image: string
  kind: CatalogKind
  tag?: string
}

export const aboutHighlights = [
  {
    title: 'Ambiente exclusivo',
    text: 'Um espaço pensado para o seu momento de cuidado, com hora marcada e atendimento calmo.',
    icon: '/images/figma/icon-salon.svg',
  },
  {
    title: 'Produtos profissionais',
    text: 'Linhas selecionadas para hidratação, cor e finalização sem agredir o fio.',
    icon: '/images/figma/icon-toiletries.svg',
  },
  {
    title: 'Técnica precisa',
    text: 'Cortes e tratamentos feitos sob diagnóstico, do comprimento à saúde do couro.',
    icon: '/images/figma/icon-cut.svg',
  },
  {
    title: 'Ritual completo',
    text: 'Da lavada especial ao spa, cada etapa é parte de um protocolo contínuo.',
    icon: '/images/figma/icon-shampoo.svg',
  },
]

export const services: CatalogItem[] = [
  {
    id: 'lavada',
    name: 'Lavada Especial',
    description: 'Higienização profunda, massagem no couro e hidratação para devolver maciez aos fios.',
    price: 150,
    image: '/images/figma/lavada.png',
    kind: 'service',
    tag: 'Ritual',
  },
  {
    id: 'corte',
    name: 'Corte Feminino',
    description: 'Corte personalizado com finalização, respeitando o movimento natural do cabelo.',
    price: 150,
    image: '/images/hair.jpg',
    kind: 'service',
    tag: 'Corte',
  },
  {
    id: 'escova',
    name: 'Escova',
    description: 'Alisamento temporário com brilho e movimento, pronto para o dia a dia ou um evento.',
    price: 150,
    image: '/images/gallery-waves.jpg',
    kind: 'service',
    tag: 'Finalização',
  },
  {
    id: 'luzes',
    name: 'Luzes',
    description: 'Iluminação pontual para dar dimensão e leveza, sem perder a identidade da cor.',
    price: 150,
    image: '/images/color.jpg',
    kind: 'service',
    tag: 'Cor',
  },
  {
    id: 'entrelace',
    name: 'Entrelace',
    description: 'Volume e comprimento com técnica segura, para um resultado natural e duradouro.',
    price: 150,
    image: '/images/figma/noiva.png',
    kind: 'service',
    tag: 'Alongamento',
  },
  {
    id: 'coloracao',
    name: 'Coloração',
    description: 'Cor uniforme ou correção, com cuidado com a fibra e o tom escolhido para você.',
    price: 150,
    image: '/images/color.jpg',
    kind: 'service',
    tag: 'Cor',
  },
  {
    id: 'penteado',
    name: 'Penteado Festa',
    description: 'Penteados para noivas, formaturas e eventos, com fixação e acabamento de salão.',
    price: 150,
    image: '/images/figma/noiva.png',
    kind: 'service',
    tag: 'Evento',
  },
  {
    id: 'selagem',
    name: 'Selagem',
    description: 'Selagem para alinhar, reduzir o frizz e devolver o brilho aos fios porosos.',
    price: 150,
    image: '/images/salon.jpg',
    kind: 'service',
    tag: 'Tratamento',
  },
]

export const products: CatalogItem[] = [
  {
    id: 'prod-shampoo',
    name: 'Shampoo Ritual',
    description: 'Limpeza suave para o dia a dia, com o mesmo cuidado usado no salão.',
    price: 89,
    image: '/images/products.jpg',
    kind: 'product',
    tag: 'Home care',
  },
  {
    id: 'prod-mascara',
    name: 'Máscara Ouro',
    description: 'Hidratação intensa para fios opacos. Deixa o cabelo macio e com peso sedoso.',
    price: 129,
    image: '/images/figma/lavada.png',
    kind: 'product',
    tag: 'Hidratação',
  },
  {
    id: 'prod-oleo',
    name: 'Óleo de Brilho',
    description: 'Finalizador leve para pontas e frizz, sem pesar o comprimento.',
    price: 79,
    image: '/images/spa.jpg',
    kind: 'product',
    tag: 'Finalização',
  },
  {
    id: 'prod-serum',
    name: 'Sérum de Pontas',
    description: 'Nutrição concentrada para selar pontas e devolver o brilho do salão em casa.',
    price: 69,
    image: '/images/makeup.jpg',
    kind: 'product',
    tag: 'Tratamento',
  },
  {
    id: 'prod-kit',
    name: 'Kit Home Care',
    description: 'Shampoo, máscara e óleo no ritual completo para manter o resultado entre visitas.',
    price: 249,
    image: '/images/salon.jpg',
    kind: 'product',
    tag: 'Kit',
  },
  {
    id: 'prod-spa',
    name: 'Kit Spa Zen',
    description: 'Óleo corporal e vela para repetir em casa o silêncio do spa.',
    price: 189,
    image: '/images/figma/spa.png',
    kind: 'product',
    tag: 'Spa',
  },
]

export const combos = [
  {
    id: 'combo-noiva',
    kicker: 'conheça nosso',
    name: 'Dia de Noiva',
    text: 'Um dia inteiro de preparação: cabelo, maquiagem e pausa para você chegar ao altar no seu tempo.',
    image: '/images/figma/noiva.png',
    price: 890,
    kind: 'service' as const,
    description: 'Cabelo, maquiagem e ritual completo para o grande dia.',
  },
  {
    id: 'combo-spa',
    kicker: 'relaxe no',
    name: 'Spa Zen',
    text: 'Massagem, estética e um ritual de silêncio para resetar o corpo antes de qualquer evento — ou sem motivo nenhum.',
    image: '/images/figma/spa.png',
    price: 320,
    kind: 'service' as const,
    description: 'Massagem e estética em um ritual de silêncio.',
  },
]

export const team = [
  { name: 'Sarah Rules', role: 'Hair Designer', image: '/images/figma/team-1.png' },
  { name: 'Sarah Rules', role: 'Hair Designer', image: '/images/figma/team-2.png' },
  { name: 'Sarah Rules', role: 'Hair Designer', image: '/images/figma/team-3.png' },
  { name: 'Sarah Rules', role: 'Hair Designer', image: '/images/figma/team-4.png' },
  { name: 'Sarah Rules', role: 'Hair Designer', image: '/images/figma/team-5.png' },
]

export const testimonials = [
  {
    name: 'Sarah Nimbus',
    role: 'Publicitária',
    text: 'Saí com o cabelo no ponto e o atendimento foi pontual do começo ao fim. Volto sempre que posso.',
    image: '/images/figma/avatar-sarah.png',
  },
  {
    name: 'Jéssika Jones',
    role: 'Advogada',
    text: 'O penteado durou a festa inteira e o espaço é calmo de verdade. Recomendo de olhos fechados.',
    image: '/images/figma/avatar-jessika.png',
  },
]

export const slots = ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00', '18:30']
