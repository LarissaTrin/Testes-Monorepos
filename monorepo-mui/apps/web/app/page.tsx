'use client'
import { Button, Typography, Calendar, NobleCheckbox } from '@repo/ui';

export default function Home() {
  return (
    // Classes do Tailwind para layout e estilos rápidos
    <main className="flex min-h-screen flex-col items-center p-24">

      <h1 className="text-3xl font-bold text-blue-600 mb-8">
        Monorepo com pnpm, MUI e Tailwind
      </h1>

      {/* Componente Typography direto do MUI */}
      <Typography variant="h5" gutterBottom>
        Isto é um componente MUI (Typography).
      </Typography>

      <div className="mt-4 p-4 bg-gray-100 rounded-lg shadow-md">
        <p className="text-lg text-gray-800">
          Este card usa classes do Tailwind.
        </p>

        {/* Componente CustomButton do seu pacote 'packages/ui'.
          Note que ele já vem com 'variant="contained"' por padrão,
          e estamos adicionando uma margem do Tailwind.
        */}
        <Button className="mt-4">
          Botão de 'packages/ui' (com mt-4 do Tailwind)
        </Button>
        <NobleCheckbox />
        <Calendar />
      </div>

    </main>
  );
}