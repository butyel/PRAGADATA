import type { IREQuestion, IREAlert } from '@/types/ire'

export const ireAlerts: Record<string, IREAlert> = {
  'ocorrencia-recente': {
    id: 'ocorrencia-recente',
    title: 'Ocorrência recente informada',
    description: 'Foi informado o aparecimento de um escorpião nos últimos 30 dias.',
  },
  'ocorrencias-repetidas': {
    id: 'ocorrencias-repetidas',
    title: 'Ocorrências repetidas informadas',
    description: 'Foi informado o aparecimento de dois ou mais escorpiões nos últimos 12 meses.',
  },
  'ocorrencia-area-interna': {
    id: 'ocorrencia-area-interna',
    title: 'Ocorrência em área interna',
    description: 'Foi informado o aparecimento de um escorpião dentro da área habitada do imóvel.',
  },
}

export const ireQuestions: IREQuestion[] = [
  {
    id: 1,
    category: 'evidencias',
    title: 'Quando um escorpião foi visto pela última vez no imóvel?',
    options: [
      { label: 'Nunca foi visto', value: 0, points: 0 },
      { label: 'Há mais de 12 meses', value: 1, points: 4 },
      { label: 'Entre 6 e 12 meses', value: 2, points: 7 },
      { label: 'Entre 31 dias e 6 meses', value: 3, points: 12 },
      { label: 'Nos últimos 30 dias', value: 4, points: 18, alertId: 'ocorrencia-recente' },
      { label: 'Não sei', value: 5, points: 0, unknown: true },
    ],
  },
  {
    id: 2,
    category: 'evidencias',
    title: 'Quantos escorpiões foram observados nos últimos 12 meses?',
    options: [
      { label: 'Nenhum', value: 0, points: 0 },
      { label: '1', value: 1, points: 4 },
      { label: '2 a 3', value: 2, points: 7, alertId: 'ocorrencias-repetidas' },
      { label: '4 ou mais', value: 3, points: 10, alertId: 'ocorrencias-repetidas' },
      { label: 'Não sei', value: 4, points: 0, unknown: true },
    ],
  },
  {
    id: 3,
    category: 'evidencias',
    title: 'Algum escorpião foi encontrado dentro da área habitada do imóvel?',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Sim', value: 1, points: 2, alertId: 'ocorrencia-area-interna' },
      { label: 'Não sei', value: 2, points: 0, unknown: true },
    ],
  },
  {
    id: 4,
    category: 'acesso',
    title: 'Existem ralos, pias ou tanques com aberturas sem tela ou proteção adequada?',
    options: [
      { label: 'Todos estão protegidos', value: 0, points: 0 },
      { label: 'Alguns estão sem proteção', value: 1, points: 4 },
      { label: 'Vários estão sem proteção', value: 2, points: 7 },
      { label: 'Não sei', value: 3, points: 0, unknown: true },
    ],
  },
  {
    id: 5,
    category: 'acesso',
    title: 'Existem frestas em portas, soleiras, rodapés ou paredes?',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Poucas', value: 1, points: 3 },
      { label: 'Várias', value: 2, points: 5 },
    ],
  },
  {
    id: 6,
    category: 'acesso',
    title: 'Existem tubulações, conduítes, caixas de fiação ou passagens técnicas sem vedação adequada?',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Algumas', value: 1, points: 3 },
      { label: 'Várias', value: 2, points: 5 },
      { label: 'Não sei', value: 3, points: 0, unknown: true },
    ],
  },
  {
    id: 7,
    category: 'acesso',
    title: 'Há aberturas estruturais que conectam áreas externas ao interior?',
    description: 'Exemplos: vãos, buracos, juntas abertas, passagens em muros ou pontos de ventilação sem proteção.',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Sim', value: 1, points: 4 },
      { label: 'Não sei', value: 2, points: 0, unknown: true },
    ],
  },
  {
    id: 8,
    category: 'acesso',
    title: 'Portas externas apresentam espaço livre significativo junto ao piso?',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Em uma porta', value: 1, points: 2 },
      { label: 'Em várias portas', value: 2, points: 4 },
    ],
  },
  {
    id: 9,
    category: 'abrigo',
    title: 'Há entulho ou material de construção acumulado?',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Pequena quantidade', value: 1, points: 3 },
      { label: 'Quantidade significativa', value: 2, points: 6 },
    ],
  },
  {
    id: 10,
    category: 'abrigo',
    title: 'Há madeira, telhas, tijolos, pedras ou outros materiais armazenados diretamente no chão?',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Sim, em pequena quantidade', value: 1, points: 2 },
      { label: 'Sim, em grande quantidade', value: 2, points: 4 },
    ],
  },
  {
    id: 11,
    category: 'abrigo',
    title: 'Existem locais com grande acúmulo de objetos ou caixas pouco movimentadas?',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Um local', value: 1, points: 2 },
      { label: 'Vários locais', value: 2, points: 4 },
    ],
  },
  {
    id: 12,
    category: 'abrigo',
    title: 'Há folhas secas, vegetação densa ou plantas encostadas em muros e paredes?',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Parcialmente', value: 1, points: 1 },
      { label: 'Sim, de forma significativa', value: 2, points: 3 },
    ],
  },
  {
    id: 13,
    category: 'abrigo',
    title: 'Existem rachaduras, buracos, paredes sem acabamento ou outros esconderijos estruturais?',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Poucos', value: 1, points: 1 },
      { label: 'Vários', value: 2, points: 3 },
    ],
  },
  {
    id: 14,
    category: 'alimento',
    title: 'Com que frequência são observadas baratas no imóvel?',
    options: [
      { label: 'Não observo', value: 0, points: 0 },
      { label: 'Raramente', value: 1, points: 3 },
      { label: 'Algumas vezes por mês', value: 2, points: 6 },
      { label: 'Frequentemente', value: 3, points: 10 },
      { label: 'Não sei', value: 4, points: 0, unknown: true },
    ],
  },
  {
    id: 15,
    category: 'alimento',
    title: 'Existem condições que favoreçam outros insetos ou pequenos invertebrados?',
    description: 'Exemplos: lixo mal acondicionado, resíduos orgânicos, presença frequente de grilos ou alta atividade de insetos.',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Algumas condições', value: 1, points: 2 },
      { label: 'Condições frequentes', value: 2, points: 5 },
    ],
  },
  {
    id: 16,
    category: 'agua-entorno',
    title: 'Existem vazamentos, umidade persistente ou áreas constantemente molhadas?',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Pontualmente', value: 1, points: 1 },
      { label: 'Frequentemente', value: 2, points: 3 },
    ],
  },
  {
    id: 17,
    category: 'agua-entorno',
    title: 'Existe terreno baldio, obra, área com entulho ou ambiente pouco manejado próximo ao imóvel?',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Sim, mas não imediatamente próximo', value: 1, points: 2 },
      { label: 'Sim, ao lado ou muito próximo', value: 2, points: 4 },
    ],
  },
  {
    id: 18,
    category: 'agua-entorno',
    title: 'O entorno imediato apresenta condições que podem oferecer abrigo ou conexão com o imóvel?',
    description: 'Exemplos: vegetação sem manutenção, materiais acumulados, muros com grandes frestas ou áreas abandonadas.',
    options: [
      { label: 'Não', value: 0, points: 0 },
      { label: 'Parcialmente', value: 1, points: 1 },
      { label: 'Sim, de forma significativa', value: 2, points: 3 },
    ],
  },
]

export function getQuestionById(id: number): IREQuestion | undefined {
  return ireQuestions.find((q) => q.id === id)
}
