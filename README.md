# PRAGADATA

Dados, prevenção e inteligência sobre pragas urbanas.

Portal especializado em controle de pragas urbanas, oferecendo guias, ferramentas gratuitas, pesquisas e uma biblioteca de referência sobre as principais espécies.

## Stack

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS** (v4)
- **MDX** para artigos
- **Lucide Icons**
- **shadcn/ui** (estilo)

## Instalação

```bash
npm install
```

## Execução

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Estrutura do Projeto

```
src/
├── app/          # Páginas (App Router)
├── components/   # Componentes reutilizáveis
├── data/         # Dados estáticos (artigos, pragas, etc.)
├── lib/          # Utilitários (metadata, schema, etc.)
└── types/        # Tipos TypeScript
content/
└── blog/         # Arquivos MDX dos artigos
```

## Como criar um artigo

1. Crie um arquivo `.mdx` em `content/blog/`
2. Adicione o frontmatter com os metadados
3. Adicione a entrada em `src/data/articles.ts`

### Exemplo de frontmatter

```mdx
export const metadata = {
  title: 'Título do Artigo',
  description: 'Descrição curta.',
  slug: 'meu-artigo',
  datePublished: '2026-01-01',
  dateModified: '2026-06-01',
  author: 'Seu Nome',
  reviewedBy: 'Revisor Técnico',
  category: 'escorpioes',
  tags: ['tag1', 'tag2'],
}
```

## Como criar uma categoria

Adicione uma entrada em `src/data/articles.ts` no array `categories`.

## Como adicionar uma praga

Adicione uma entrada em `src/data/pests.ts`.

## Como adicionar uma ferramenta

Adicione uma entrada na página de ferramentas em `src/app/ferramentas/` e crie a página da ferramenta.

## Deploy na Vercel

1. Conecte o repositório na [Vercel](https://vercel.com)
2. Configure a variável de ambiente `NEXT_PUBLIC_SITE_URL`
3. Deploy automático a cada push na branch principal

## Variáveis de Ambiente

Copie `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

## Licença

Todos os direitos reservados.
