import type { ArticleMeta, Category } from '@/types'

export const categories: Category[] = [
  { title: 'Escorpiões', slug: 'escorpioes', description: 'Tudo sobre escorpiões, riscos e prevenção.' },
  { title: 'Baratas', slug: 'baratas', description: 'Guia completo sobre baratas urbanas.' },
  { title: 'Ratos', slug: 'ratos', description: 'Informações sobre ratos e controle de roedores.' },
  { title: 'Cupins', slug: 'cupins', description: 'Saiba tudo sobre cupins e como identificar infestações.' },
  { title: 'Formigas', slug: 'formigas', description: 'Guia sobre formigas urbanas e controle.' },
  { title: 'Mosquitos', slug: 'mosquitos', description: 'Informações sobre mosquitos e prevenção.' },
  { title: 'Aranhas', slug: 'aranhas', description: 'Guia sobre aranhas urbanas.' },
  { title: 'Pulgas e Carrapatos', slug: 'pulgas-carrapatos', description: 'Sobre pulgas, carrapatos e controle.' },
  { title: 'Prevenção', slug: 'prevencao', description: 'Dicas de prevenção contra pragas urbanas.' },
  { title: 'Controle de Pragas', slug: 'controle-de-pragas', description: 'Estratégias de controle integrado de pragas.' },
]

export const articles: ArticleMeta[] = [
  {
    title: 'Escorpião Amarelo é Perigoso? Entenda os Riscos e Como Proteger Sua Casa',
    description:
      'O escorpião amarelo (Tityus serrulatus) é a espécie mais perigosa do Brasil. Saiba identificar, entender os riscos e proteger sua residência.',
    slug: 'escorpiao-amarelo-e-perigoso',
    datePublished: '2026-02-15',
    dateModified: '2026-06-20',
    author: 'Rafael Fernandes',
    reviewedBy: 'Dra. Mariana Costa',
    category: 'escorpioes',
    tags: ['escorpião amarelo', 'Tityus serrulatus', 'escorpião perigoso', 'acidente com escorpião'],
    featuredImage: '/images/escorpiao-amarelo.jpg',
    featuredImageAlt: 'Escorpião amarelo em superfície clara',
    excerpt:
      'O escorpião amarelo é responsável pela maioria dos acidentes graves no Brasil. Aprenda a identificar e proteger sua casa.',
    readingTime: 8,
  },
  {
    title: 'Como Acabar com Baratas e Evitar o Aparecimento de Escorpiões',
    description:
      'Baratas atraem escorpiões. Descubra como eliminar baratas da sua casa e reduzir o risco de aparecimento de escorpiões.',
    slug: 'como-acabar-com-baratas',
    datePublished: '2026-03-10',
    dateModified: '2026-06-18',
    author: 'Rafael Fernandes',
    reviewedBy: 'Dr. Paulo Oliveira',
    category: 'baratas',
    tags: ['baratas', 'eliminar baratas', 'escorpiões', 'prevenção'],
    featuredImage: '/images/barata.jpg',
    featuredImageAlt: 'Barata urbana em ambiente doméstico',
    excerpt:
      'Baratas são uma das principais fontes de alimento para escorpiões. Controlar baratas é essencial para a segurança da sua casa.',
    readingTime: 7,
  },
  {
    title: 'Ralos Atraem Escorpiões? Veja Como Proteger Sua Casa',
    description:
      'Ralos são uma das principais portas de entrada para escorpiões. Aprenda como vedar e proteger os ralos da sua residência.',
    slug: 'ralos-atraem-escorpioes',
    datePublished: '2026-04-05',
    dateModified: '2026-06-22',
    author: 'Rafael Fernandes',
    reviewedBy: 'Dra. Mariana Costa',
    category: 'escorpioes',
    tags: ['ralos', 'escorpiões', 'proteção', 'vedação', 'prevenção'],
    featuredImage: '/images/ralo-protegido.jpg',
    featuredImageAlt: 'Ralo residencial com tampa de proteção',
    excerpt:
      'Ralos sem proteção são um convite para escorpiões. Saiba quais medidas tomar para vedar corretamente sua casa.',
    readingTime: 6,
  },
]
