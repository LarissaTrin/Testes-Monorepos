'use client';

import { Button as MuiButton, ButtonProps } from '@mui/material';

// Criamos um wrapper
// (Você pode customizar estilos padrão, variantes, etc., aqui)
export const Button = (props: ButtonProps) => {
  return <MuiButton variant={props.variant || 'contained'} {...props} />;
};