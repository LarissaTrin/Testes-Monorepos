# Turborepo Tailwind CSS starter

This Turborepo starter is maintained by the Turborepo core team.

## Using this example

Run the following command:

```sh
npx create-turbo@latest -e with-tailwind
```

## What's inside?

This Turborepo includes the following packages/apps:

### Apps and Packages

- `docs`: a [Next.js](https://nextjs.org/) app with [Tailwind CSS](https://tailwindcss.com/)
- `web`: another [Next.js](https://nextjs.org/) app with [Tailwind CSS](https://tailwindcss.com/)
- `ui`: a stub React component library with [Tailwind CSS](https://tailwindcss.com/) shared by both `web` and `docs` applications
- `@repo/eslint-config`: `eslint` configurations (includes `eslint-config-next` and `eslint-config-prettier`)
- `@repo/typescript-config`: `tsconfig.json`s used throughout the monorepo

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

### Building packages/ui

This example is set up to produce compiled styles for `ui` components into the `dist` directory. The component `.tsx` files are consumed by the Next.js apps directly using `transpilePackages` in `next.config.ts`. This was chosen for several reasons:

- Make sharing one `tailwind.config.ts` to apps and packages as easy as possible.
- Make package compilation simple by only depending on the Next.js Compiler and `tailwindcss`.
- Ensure Tailwind classes do not overwrite each other. The `ui` package uses a `ui-` prefix for it's classes.
- Maintain clear package export boundaries.

Another option is to consume `packages/ui` directly from source without building. If using this option, you will need to update the `tailwind.config.ts` in your apps to be aware of your package locations, so it can find all usages of the `tailwindcss` class names for CSS compilation.

For example, in [tailwind.config.ts](packages/tailwind-config/tailwind.config.ts):

```js
  content: [
    // app content
    `src/**/*.{js,ts,jsx,tsx}`,
    // include packages if not transpiling
    "../../packages/ui/*.{js,ts,jsx,tsx}",
  ],
```

If you choose this strategy, you can remove the `tailwindcss` and `autoprefixer` dependencies from the `ui` package.

### Utilities

This Turborepo has some additional tools already setup for you:

- [Tailwind CSS](https://tailwindcss.com/) for styles
- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting


# 🚀 Adicionando um Novo App Next.js ao Monorepo

Este guia documenta o processo para adicionar um novo aplicativo Next.js (por exemplo, `apps/admin`) a este monorepo, garantindo que ele compartilhe a configuração do `packages/ui`, `packages/tailwind-config` e `shadcn/ui`.

## Passo 1: Criar o Novo App Next.js

Use o `pnpm` (na **raiz** do monorepo) para criar um novo aplicativo Next.js dentro da pasta `apps/`.

```bash
# Estando na pasta raiz (ex: my-turborepo/)
pnpm create next-app ./apps/admin
```

Responda às perguntas do instalador:

Would you like to use TypeScript? Sim

Would you like to use ESLint? Sim

Would you like to use Tailwind CSS? Sim (Importante!)

Would you like to use 'src' directory? Sim (Recomendado para consistência)

Would you like to use App Router? Sim

...alias? Não (Vamos configurar manualmente)

Passo 2: Configurar o package.json do App
O create-next-app cria um package.json "standalone". Precisamos conectá-lo ao nosso monorepo.

Abra o apps/admin/package.json:

Renomeie o pacote: Mude o "name" para seguir o escopo do repositório.
"name": "@repo/admin",
Adicione as dependências do Workspace: Adicione seus pacotes internos (ui, tailwind-config, etc.).
"dependencies": {
  // ... (next, react, react-dom)
  "@repo/ui": "workspace:*"
},
"devDependencies": {
  // ... (typescript, @types/react, etc)
  "@repo/eslint-config": "workspace:*",
  "@repo/tailwind-config": "workspace:*"
}
asso 3: Conectar Configs de Estilo (Tailwind e PostCSS)
Precisamos dizer ao novo app para usar nossas configurações compartilhadas.

B. postcss.config.js
Edite o apps/admin/postcss.config.js para usar a configuração compartilhada.
// apps/admin/postcss.config.js
import { postcssConfig } from "@repo/tailwind-config/postcss";

export default postcssConfig;

Passo 4: Configurar o tsconfig.json (Aliases)
Edite o apps/admin/tsconfig.json para adicionar os aliases de caminho. Isso é crucial para que o shadcn/ui funcione e para a organização interna.

Adicione as chaves baseUrl e paths dentro de compilerOptions:

{
  "extends": "@repo/tsconfig/nextjs.json", // (Ou o nome do seu config base)
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"], // (ou "./*" se não usar 'src')
      "@/ui/*": ["../../packages/ui/src/*"]
    }
    // ... (outras opções podem estar aqui)
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}

Passo 5: Instalar Dependências
Depois de salvar as mudanças nos arquivos package.json e tsconfig.json:

Pare o servidor (pnpm dev), se estiver rodando.

Volte para a raiz do monorepo.

Rode pnpm install para conectar tudo.
# (na pasta raiz)
pnpm install

Passo 6: Configurar o shadcn/ui para o Novo App
Cada app precisa do seu próprio components.json ("o manual de instruções").

Entre na pasta do novo app:
cd apps/admin
Rode o init do shadcn dentro desta pasta:
pnpm dlx shadcn@latest init

Responda às perguntas exatamente como você fez no apps/web:

Where is your global CSS file? src/app/globals.css (ou app/globals.css)

...alias for components: @/ui/components

...alias for utils: @/ui/lib

Passo 7: Rodar o Projeto
Você está pronto! Volte para a raiz e inicie o servidor de desenvolvimento.
# (na pasta raiz)
cd ../..
pnpm dev