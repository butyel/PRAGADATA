import type { Guide } from '@/types'

export const guides: Guide[] = [
  {
    title: 'Guia Completo sobre Escorpiões',
    slug: 'escorpioes',
    description: 'Tudo o que você precisa saber sobre escorpiões: identificação, riscos, prevenção e como agir em caso de acidente.',
    image: '/images/guia-escorpiao.jpg',
    imageAlt: 'Guia completo sobre escorpiões',
    category: 'escorpioes',
    sections: ['Identificação', 'Riscos', 'Prevenção', 'O que fazer em caso de acidente'],
  },
  {
    title: 'Guia Completo sobre Baratas',
    slug: 'baratas',
    description: 'Saiba como identificar, prevenir e eliminar infestações de baratas em sua residência.',
    image: '/images/guia-baratas.jpg',
    imageAlt: 'Guia completo sobre baratas',
    category: 'baratas',
    sections: ['Identificação', 'Riscos', 'Prevenção', 'Métodos de controle'],
  },
  {
    title: 'Guia Completo sobre Ratos',
    slug: 'ratos',
    description: 'Guia definitivo sobre ratos urbanos: espécies, riscos à saúde, sinais de infestação e controle.',
    image: '/images/guia-ratos.jpg',
    imageAlt: 'Guia completo sobre ratos',
    category: 'ratos',
    sections: ['Identificação', 'Riscos', 'Prevenção', 'Controle de roedores'],
  },
  {
    title: 'Guia Completo sobre Cupins',
    slug: 'cupins',
    description: 'Aprenda a identificar sinais de cupins, avaliar danos e proteger sua casa contra infestações.',
    image: '/images/guia-cupins.jpg',
    imageAlt: 'Guia completo sobre cupins',
    category: 'cupins',
    sections: ['Identificação', 'Danos', 'Prevenção', 'Tratamento'],
  },
]
