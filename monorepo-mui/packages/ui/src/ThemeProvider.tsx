'use client';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Crie seu tema (opcional)
const theme = createTheme({
  palette: {
    mode: 'light', // ou 'dark'
  },
});

export default function MUIProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider theme={theme}>
      {/* CssBaseline aplica o "reset" global que o preflight faria */}
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}