'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Box, Button, Container, Grid, Typography, CircularProgress, Paper, Stack } from '@mui/material';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import Face3Icon from '@mui/icons-material/Face3';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import LogoutIcon from '@mui/icons-material/Logout';
import { useAuth } from '../contexts/AuthContext';
import { useLogoutMutation } from '../hooks/useAuthMutations';
import { useNavigationLinks } from '../hooks/useNavigationLinks';

interface DashboardActionCardProps {
  title: string;
  subtitle: string;
  accentColor: string;
  iconBg: string;
  icon: React.ReactNode;
  onClick: () => void;
}

function DashboardActionCard({
  title,
  subtitle,
  accentColor,
  iconBg,
  icon,
  onClick,
}: DashboardActionCardProps) {
  return (
    <Paper
      elevation={2}
      onClick={onClick}
      sx={{
        borderRadius: 4,
        overflow: 'hidden',
        textAlign: 'center',
        cursor: 'pointer',
        height: '100%',
        transition: 'all 0.25s ease',
        boxShadow: '0 6px 20px rgba(61, 43, 36, 0.06)',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: '0 14px 28px rgba(242, 145, 136, 0.2)',
        },
      }}
    >
      <Box sx={{ height: 6, bgcolor: accentColor }} />
      <Box sx={{ p: 4 }}>
        <Box
          sx={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            bgcolor: iconBg,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 2,
          }}
        >
          {icon}
        </Box>
        <Typography variant="h6" sx={{ color: '#3D2B24', fontWeight: 700, mb: 0.5 }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: '#75635C' }}>
          {subtitle}
        </Typography>
      </Box>
    </Paper>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAuth();
  const logoutMutation = useLogoutMutation();
  useNavigationLinks();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#FDFBF9' }}>
      <Container maxWidth="md" sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', py: 4 }}>
        {/* Barra superior com logo reduzida, saudação e logout */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 4,
            pb: 2,
            borderBottom: '1px solid rgba(242, 145, 136, 0.2)',
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Box
              component="img"
              src="/assets/logo-por-elas.png"
              alt="Logo Por Elas"
              sx={{ width: 44, height: 'auto', borderRadius: 1 }}
            />
            <Box>
              <Typography variant="subtitle2" sx={{ color: '#3D2B24', fontWeight: 700, lineHeight: 1.2 }}>
                {user?.name ? `Olá, ${user.name}` : 'Recepção Por Elas'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#6FA67B', fontWeight: 600 }}>
                A flor mais bela
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="outlined"
            size="small"
            onClick={() => logoutMutation.mutate()}
            disabled={logoutMutation.isPending}
            startIcon={
              logoutMutation.isPending ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <LogoutIcon fontSize="small" />
              )
            }
            sx={{
              borderRadius: 6,
              textTransform: 'none',
              fontWeight: 600,
              px: 2.5,
              borderColor: '#F29188',
              color: '#D97268',
              '&:hover': {
                borderColor: '#D97268',
                bgcolor: 'rgba(242, 145, 136, 0.08)',
              },
            }}
          >
            {logoutMutation.isPending ? 'Saindo...' : 'Sair'}
          </Button>
        </Box>

        {/* Conteúdo central */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', pb: 6 }}>
          <Box sx={{ textAlign: 'center', mb: 5 }}>
            <Typography variant="h4" sx={{ color: '#3D2B24', fontWeight: 700, mb: 1 }}>
              Painel de Gestão — Por Elas
            </Typography>
            <Typography variant="body1" sx={{ color: '#75635C' }}>
              Selecione uma opção abaixo para organizar os atendimentos do projeto
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 4 }}>
              <DashboardActionCard
                title="Novo Evento"
                subtitle="Criar e configurar ações sociais"
                accentColor="#F29188"
                iconBg="rgba(242, 145, 136, 0.14)"
                icon={<EventAvailableIcon sx={{ fontSize: 38, color: '#F29188' }} />}
                onClick={() => router.push('/evento')}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <DashboardActionCard
                title="Cadastrar Mulher"
                subtitle="Incluir participante na fila"
                accentColor="#6FA67B"
                iconBg="rgba(111, 166, 123, 0.14)"
                icon={<Face3Icon sx={{ fontSize: 38, color: '#6FA67B' }} />}
                onClick={() => router.push('/cadastro')}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <DashboardActionCard
                title="Gerenciar Fila"
                subtitle="Acompanhar status de atendimento"
                accentColor="#F29188"
                iconBg="rgba(242, 145, 136, 0.14)"
                icon={<FormatListNumberedIcon sx={{ fontSize: 38, color: '#F29188' }} />}
                onClick={() => router.push('/lista')}
              />
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}