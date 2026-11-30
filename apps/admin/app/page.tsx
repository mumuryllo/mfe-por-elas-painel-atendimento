'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  Stack,
  Link as MuiLink,
  CircularProgress,
} from '@mui/material';
import { loginSchema, LoginForm } from '../schemas/loginSchema';
import { useLoginMutation } from './hooks/useAuthMutations';

export default function LoginPage() {
  const loginMutation = useLoginMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginForm) => {
    loginMutation.mutate(data);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#FDFBF9', display: 'flex', alignItems: 'center', py: 4 }}>
      <Container maxWidth="xs">
        <Paper
          elevation={3}
          sx={{
            borderRadius: 4,
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(242, 145, 136, 0.14)',
          }}
        >
          {/* Faixa superior inspirada nas cores da logo */}
          <Box
            sx={{
              height: 6,
              background: 'linear-gradient(90deg, #F29188 0%, #6FA67B 100%)',
            }}
          />

          <Box sx={{ p: { xs: 3, sm: 4 } }}>
            <Stack direction="column" sx={{ alignItems: 'center', mb: 3 }}>
              <Box
                component="img"
                src="/assets/logo-por-elas.png"
                alt="Projeto Por Elas - A flor mais bela"
                sx={{ width: 140, height: 'auto', mb: 1.5 }}
              />
              <Typography
                variant="subtitle1"
                sx={{
                  color: '#6FA67B',
                  fontWeight: 600,
                  letterSpacing: 0.5,
                  textAlign: 'center',
                }}
              >
                Acesso Restrito • Recepção
              </Typography>
            </Stack>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <TextField
                {...register('email')}
                label="E-mail"
                fullWidth
                margin="normal"
                disabled={loginMutation.isPending}
                error={!!errors.email}
                helperText={errors.email?.message}
              />
              <TextField
                {...register('password')}
                label="Senha"
                type="password"
                fullWidth
                margin="normal"
                disabled={loginMutation.isPending}
                error={!!errors.password}
                helperText={errors.password?.message}
              />

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
                <MuiLink
                  component={Link}
                  href="/redefinir-senha"
                  underline="hover"
                  sx={{ color: '#6FA67B', fontSize: '0.875rem', fontWeight: 600 }}
                >
                  Esqueci minha senha
                </MuiLink>
              </Box>

              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                disabled={loginMutation.isPending}
                sx={{
                  mt: 3,
                  py: 1.5,
                  borderRadius: 6,
                  fontWeight: 700,
                  bgcolor: '#F29188',
                  color: '#FFFFFF',
                  boxShadow: '0 4px 14px rgba(242, 145, 136, 0.4)',
                  '&:hover': { bgcolor: '#D97268' },
                }}
              >
                {loginMutation.isPending ? <CircularProgress size={24} color="inherit" /> : 'ENTRAR'}
              </Button>
            </form>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}