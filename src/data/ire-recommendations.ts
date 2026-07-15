import type { IRERecommendation, IRECategorySlug } from '@/types/ire'

export const ireRecommendations: IRERecommendation[] = [
  {
    id: 'proteger-ralos',
    title: 'Proteja ralos e outras aberturas',
    description: 'Verifique ralos, pias, tanques e outras aberturas e utilize proteção adequada quando necessário.',
    priority: 1,
    relatedCategory: 'acesso' as IRECategorySlug,
  },
  {
    id: 'vedar-frestas',
    title: 'Vede frestas e pontos de entrada',
    description: 'Corrija frestas em portas, soleiras, rodapés e paredes que possam funcionar como vias de acesso ou abrigo.',
    priority: 2,
    relatedCategory: 'acesso' as IRECategorySlug,
  },
  {
    id: 'vedar-passagens-tecnicas',
    title: 'Revise tubulações e passagens técnicas',
    description: 'Verifique tubulações, conduítes, caixas de fiação e outras passagens que possam apresentar aberturas.',
    priority: 3,
    relatedCategory: 'acesso' as IRECategorySlug,
  },
  {
    id: 'corrigir-aberturas',
    title: 'Corrija aberturas estruturais',
    description: 'Identifique vãos, buracos, juntas abertas e outros pontos de conexão entre áreas externas e internas.',
    priority: 4,
    relatedCategory: 'acesso' as IRECategorySlug,
  },
  {
    id: 'vedar-portas',
    title: 'Revise a vedação inferior das portas',
    description: 'Reduza espaços excessivos entre portas externas e o piso quando houver possibilidade de acesso.',
    priority: 5,
    relatedCategory: 'acesso' as IRECategorySlug,
  },
  {
    id: 'remover-entulho',
    title: 'Remova entulho e materiais acumulados',
    description: 'Elimine acúmulos desnecessários que possam oferecer abrigo e mantenha a área organizada.',
    priority: 6,
    relatedCategory: 'abrigo' as IRECategorySlug,
  },
  {
    id: 'organizar-materiais',
    title: 'Organize materiais armazenados',
    description: 'Evite manter madeira, telhas, tijolos, pedras e outros materiais diretamente no chão por longos períodos.',
    priority: 7,
    relatedCategory: 'abrigo' as IRECategorySlug,
  },
  {
    id: 'reduzir-acumulo',
    title: 'Reduza locais de acúmulo',
    description: 'Organize caixas, objetos e áreas pouco movimentadas e realize inspeções periódicas.',
    priority: 8,
    relatedCategory: 'abrigo' as IRECategorySlug,
  },
  {
    id: 'manejar-vegetacao',
    title: 'Faça o manejo da vegetação',
    description: 'Evite vegetação excessivamente densa e o acúmulo de folhas secas junto a paredes e muros.',
    priority: 9,
    relatedCategory: 'abrigo' as IRECategorySlug,
  },
  {
    id: 'corrigir-esconderijos',
    title: 'Corrija esconderijos estruturais',
    description: 'Repare rachaduras, buracos e outros pontos estruturais que possam oferecer abrigo.',
    priority: 10,
    relatedCategory: 'abrigo' as IRECategorySlug,
  },
  {
    id: 'reduzir-fontes-alimento',
    title: 'Reduza fontes de alimento',
    description: 'A presença frequente de baratas e outros insetos pode favorecer a disponibilidade de alimento para escorpiões. Priorize o manejo dessas condições.',
    priority: 11,
    relatedCategory: 'alimento' as IRECategorySlug,
  },
  {
    id: 'controlar-condicoes-insetos',
    title: 'Reduza condições que favorecem insetos',
    description: 'Mantenha resíduos bem acondicionados, evite restos orgânicos expostos e corrija condições que aumentem a presença de insetos.',
    priority: 12,
    relatedCategory: 'alimento' as IRECategorySlug,
  },
  {
    id: 'corrigir-umidade',
    title: 'Corrija vazamentos e umidade persistente',
    description: 'Identifique e corrija pontos de umidade excessiva e vazamentos quando possível.',
    priority: 13,
    relatedCategory: 'agua-entorno' as IRECategorySlug,
  },
  {
    id: 'monitorar-entorno',
    title: 'Monitore condições do entorno',
    description: 'Observe áreas próximas com entulho, obras, terrenos pouco manejados ou outras condições que possam influenciar o ambiente ao redor do imóvel.',
    priority: 14,
    relatedCategory: 'agua-entorno' as IRECategorySlug,
  },
  {
    id: 'manejar-entorno',
    title: 'Melhore o manejo do entorno imediato',
    description: 'Reduza materiais acumulados, vegetação excessiva e outros pontos que possam oferecer abrigo ou conexão com o imóvel.',
    priority: 15,
    relatedCategory: 'agua-entorno' as IRECategorySlug,
  },
]

export function getRecommendationById(id: string): IRERecommendation | undefined {
  return ireRecommendations.find((r) => r.id === id)
}

export const generalPreventiveRecommendations: IRERecommendation[] = [
  {
    id: 'inspecao-periodica',
    title: 'Realize inspeções periódicas',
    description: 'Mantenha uma rotina de inspeção em áreas internas e externas para identificar alterações no ambiente.',
    priority: 16,
    relatedCategory: 'acesso' as IRECategorySlug,
  },
  {
    id: 'monitoramento-continuo',
    title: 'Mantenha a manutenção preventiva',
    description: 'Continue com as práticas de vedação, limpeza e organização que ajudam a manter o ambiente menos favorável.',
    priority: 17,
    relatedCategory: 'abrigo' as IRECategorySlug,
  },
]
