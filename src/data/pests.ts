import type { Pest } from '@/types'

export const pests: Pest[] = [
  {
    slug: 'escorpiao',
    name: 'Escorpião',
    scientificName: 'Tityus serrulatus',
    summary: 'O escorpião amarelo é a espécie mais perigosa do Brasil, responsável pela maioria dos acidentes graves.',
    description:
      'Os escorpiões são aracnídeos da ordem Scorpiones, adaptados a ambientes urbanos. No Brasil, a espécie Tityus serrulatus (escorpião amarelo) é a mais relevante para a saúde pública devido à alta toxicidade de seu veneno e sua capacidade de proliferação em áreas urbanas.',
    identification:
      'Corpo segmentado com cauda alongada terminando em um ferrão. O escorpião amarelo possui coloração amarelo-clara com manchas escuras no dorso. Mede entre 5 e 7 cm na fase adulta.',
    characteristics: [
      'Corpo dividido em cefalotórax e abdômen',
      'Quatro pares de patas',
      'Um par de pedipalpos (pinças)',
      'Cauda com segmentos e ferrão na extremidade',
      'Bioluminescência: brilham sob luz ultravioleta',
    ],
    habitat:
      'Ambientes quentes e úmidos. Em áreas urbanas, são encontrados em entulhos, telhas, tijolos, ralos, caixas de gordura, frestas em paredes e locais com acúmulo de materiais.',
    feeding:
      'Alimentam-se principalmente de baratas, grilos e outros insetos. A presença de baratas em uma residência é um fator de atração para escorpiões.',
    risks:
      'O veneno do escorpião amarelo contém neurotoxinas que podem causar dor intensa, sudorese, náuseas, vômitos e, em casos graves, complicações cardiorrespiratórias. Crianças e idosos são os mais vulneráveis.',
    prevention:
      'Manter quintais limpos, vedar frestas em paredes, instalar telas em ralos, eliminar baratas, evitar acúmulo de entulhos e materiais de construção, e manter a grama aparada.',
    signs: [
      'Presença de escorpiões vivos ou mortos',
      'Restos de baratas',
      'Fezes de escorpião',
      'Locais com entulho ou materiais empilhados',
    ],
    image: '/images/escorpiao.jpg',
    imageAlt: 'Escorpião amarelo em vista superior',
  },
  {
    slug: 'barata',
    name: 'Barata',
    scientificName: 'Periplaneta americana / Blattella germanica',
    summary: 'As baratas são insetos urbanos que podem transmitir doenças e servir de alimento para escorpiões.',
    description:
      'As baratas são insetos da ordem Blattodea, adaptadas a ambientes urbanos. As espécies mais comuns no Brasil são a barata americana (Periplaneta americana) e a barata alemã (Blattella germanica).',
    identification:
      'Corpo achatado e ovalado, antenas longas e finas, seis patas com espinhos. Coloração marrom-avermelhada (americana) ou marrom-clara (alemã). Medem entre 1,5 e 4 cm.',
    characteristics: [
      'Corpo achatado que permite esconder-se em frestas',
      'Antenas longas e sensoriais',
      'Asas funcionais (americana) ou reduzidas (alemã)',
      'Alta capacidade reprodutiva',
      'Hábitos noturnos',
    ],
    habitat:
      'Cozinhas, banheiros, depósitos, esgotos, caixas de gordura, frestas em paredes e locais com umidade e alimento disponível.',
    feeding:
      'Onívoras: alimentam-se de restos de alimentos, papel, tecido, sabão e matéria orgânica em decomposição.',
    risks:
      'As baratas podem contaminar alimentos e superfícies com bactérias como Salmonella e E. coli. Além disso, suas fezes e fragmentos de corpo podem desencadear alergias e asma.',
    prevention:
      'Manter a cozinha limpa, não deixar restos de alimentos expostos, vedar frestas, armazenar alimentos em recipientes fechados, e eliminar fontes de umidade.',
    signs: [
      'Presença de baratas vivas ou mortas',
      'Fezes pequenas e escuras',
      'Ootecas (cápsulas de ovos)',
      'Odor característico em infestações',
    ],
    image: '/images/barata.jpg',
    imageAlt: 'Barata urbana em vista lateral',
  },
  {
    slug: 'rato',
    name: 'Rato',
    scientificName: 'Rattus norvegicus / Rattus rattus',
    summary: 'Ratos são roedores urbanos que causam prejuízos e transmitem doenças graves.',
    description:
      'Os ratos são roedores da família Muridae. As espécies mais comuns em áreas urbanas são a ratazana (Rattus norvegicus) e o rato de telhado (Rattus rattus).',
    identification:
      'Corpo alongado, cauda longa e escamosa, orelhas e olhos proporcionalmente grandes. A ratazana é maior e mais robusta.',
    characteristics: [
      'Incisivos que crescem continuamente',
      'Excelentes escaladores (Rattus rattus)',
      'Bons nadadores (Rattus norvegicus)',
      'Reprodução rápida',
      'Hábitos noturnos',
    ],
    habitat:
      'Esgotos, lixões, depósitos, forros, telhados, jardins e qualquer local com abrigo, água e alimento.',
    feeding: 'Onívoros: alimentam-se de restos de alimentos, grãos, frutas, insetos e até pequenos animais.',
    risks:
      'Transmitem leptospirose, hantavirose, peste bubônica e salmonelose. Causam prejuízos materiais roendo fiações, estruturas e alimentos.',
    prevention:
      'Armazenar alimentos em recipientes fechados, vedar frestas e buracos, manter lixeiras tampadas, e eliminar acúmulo de entulhos.',
    signs: [
      'Fezes alongadas com pontas',
      'Marcas de roedura',
      'Trilhas e manchas de gordura',
      'Ruídos em forros e paredes',
    ],
    image: '/images/rato.jpg',
    imageAlt: 'Rato urbano em ambiente doméstico',
  },
  {
    slug: 'cupim',
    name: 'Cupim',
    scientificName: 'Coptotermes gestroi / Nasutitermes spp.',
    summary: 'Cupins são insetos sociais que causam danos silenciosos a estruturas de madeira.',
    description:
      'Os cupins são insetos da ordem Isoptera, conhecidos por se alimentarem de celulose. Vivem em colônias altamente organizadas com castas distintas.',
    identification:
      'Corpo mole e claro, com asas iguais (alados) ou sem asas (operários e soldados). Os alados são confundidos com formigas, mas possuem quatro asas de mesmo tamanho.',
    characteristics: [
      'Vida social em colônias',
      'Divisão em castas (operários, soldados, alados, rei e rainha)',
      'Alimentação baseada em celulose',
      'Constroem túneis de terra (cupinzeiros)',
      'Danos silenciosos e progressivos',
    ],
    habitat:
      'Estruturas de madeira em construções, móveis, árvores, papelões e qualquer material com celulose.',
    feeding: 'Celulose presente em madeira, papel, papelão, tecidos de algodão e derivados.',
    risks:
      'Causam danos estruturais significativos em imóveis, comprometendo vigas, portas, rodapés e móveis. Os prejuízos financeiros podem ser elevados.',
    prevention:
      'Inspeções periódicas em estruturas de madeira, tratar madeiras com produtos específicos, eliminar umidade, e manter ventilação adequada.',
    signs: [
      'Túneis de terra sobre superfícies',
      'Asas descartadas próximas a janelas',
      'Madeira com som oco',
      'Pequenos orifícios em móveis',
    ],
    image: '/images/cupim.jpg',
    imageAlt: 'Cupim em madeira',
  },
  {
    slug: 'formiga',
    name: 'Formiga',
    scientificName: 'Solenopsis spp. / Camponotus spp.',
    summary: 'Formigas urbanas podem ser pragas domésticas e algumas espécies causam picadas dolorosas.',
    description:
      'Formigas são insetos sociais da família Formicidae. Em áreas urbanas, as espécies mais problemáticas são as formigas cortadeiras, formigas lava-pés e formigas carpinteiras.',
    identification:
      'Corpo segmentado em cabeça, tórax e abdômen, com antenas curvas e seis patas. Coloração variável conforme a espécie.',
    characteristics: [
      'Organização social em colônias',
      'Divisão de trabalho entre castas',
      'Comunicação por feromônios',
      'Capacidade de carregar alimentos pesados',
      'Adaptação a diversos ambientes',
    ],
    habitat:
      'Jardins, calçadas, frestas em paredes, rodapés, cozinhas, despensas e áreas com acesso a alimentos.',
    feeding:
      'Variável conforme a espécie: alimentos doces, proteínas, gorduras, sementes, folhas e outros insetos.',
    risks:
      'Algumas espécies picam e causam reações alérgicas. Contaminam alimentos e superfícies. Formigas carpinteiras danificam estruturas de madeira.',
    prevention:
      'Vedar frestas, armazenar alimentos em recipientes fechados, limpar superfícies, eliminar fontes de água e vedar entrada de formigas.',
    signs: [
      'Trilhas de formigas',
      'Montes de terra próximos a calçadas',
      'Presença próxima a alimentos',
      'Asas descartadas (formigas aladas)',
    ],
    image: '/images/formiga.jpg',
    imageAlt: 'Formiga urbana em superfície',
  },
  {
    slug: 'mosquito',
    name: 'Mosquito',
    scientificName: 'Aedes aegypti / Culex spp.',
    summary: 'Mosquitos urbanos transmitem doenças como dengue, zika e chikungunya.',
    description:
      'Mosquitos são insetos da ordem Diptera. O Aedes aegypti é o mais relevante para a saúde pública por ser vetor de arboviroses.',
    identification:
      'Corpo fino e alongado, um par de asas, pernas longas e finas. O Aedes aegypti possui listras brancas no corpo e nas pernas.',
    characteristics: [
      'Metamorfose completa (ovo, larva, pupa, adulto)',
      'Fêmeas hematófagas (alimentam-se de sangue)',
      'Voam curtas distâncias',
      'Reprodução em água parada',
      'Hábitos diurnos (Aedes) ou noturnos (Culex)',
    ],
    habitat:
      'Criadouros com água parada: vasos, pneus, calhas, caixas d\'água abertas, pratos de plantas e recipientes descartáveis.',
    feeding:
      'Fêmeas alimentam-se de sangue humano e animal. Machos alimentam-se de néctar e seiva de plantas.',
    risks:
      'Transmissão de dengue, zika, chikungunya e febre amarela. Podem causar reações alérgicas locais nas picadas.',
    prevention:
      'Eliminar água parada, vedar caixas d\'água, limpar calhas, usar telas em janelas e repelentes, e manter quintais limpos.',
    signs: [
      'Presença de mosquitos adultos',
      'Larvas em água parada',
      'Picadas frequentes',
      'Zumbido característico',
    ],
    image: '/images/mosquito.jpg',
    imageAlt: 'Mosquito Aedes aegypti',
  },
]
