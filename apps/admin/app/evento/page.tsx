'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  Alert,
  Stack,
} from '@mui/material';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useRouter } from 'next/navigation';
import { eventoSchema, EventoForm } from '../../schemas/eventoSchema';

export default function EventoPage() {
  const router = useRouter();
  const [sucesso, setSucesso] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EventoForm>({
    resolver: zodResolver(eventoSchema),
  });

  const onSubmit = (data: EventoForm) => {
    console.log('Evento Criado:', data);
    setSucesso(true);
    reset();
    setTimeout(() => setSucesso(false), 3000);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#FDFBF9', py: 6 }}>
      <Container maxWidth="sm">
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => router.push('/dashboard')}
          sx={{ mb: 2, color: '#75635C', fontWeight: 600 }}
        >
          Voltar ao Painel
        </Button>

        <Paper
          elevation={2}
          sx={{
            borderRadius: 4,
            overflow: 'hidden',
            boxShadow: '0 8px 24px rgba(61, 43, 36, 0.07)',
          }}
        >
          {/* Faixa superior alinhada com o card de Novo Evento do Dashboard */}
          <Box
            sx={{
              height: 6,
              background: 'linear-gradient(90deg, #F29188 0%, #6FA67B 100%)',
            }}
          />

          <Box sx={{ p: { xs: 3, sm: 4 } }}>
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  bgcolor: 'rgba(242, 145, 136, 0.14)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 1.5,
                }}
              >
                <EventAvailableIcon sx={{ fontSize: 32, color: '#F29188' }} />
              </Box>
              <Typography variant="h5" sx={{ color: '#3D2B24', fontWeight: 700 }}>
                Cadastrar Evento
              </Typography>
              <Typography variant="body2" sx={{ color: '#75635C', mt: 0.5 }}>
                Configure a data e os horários da próxima ação social
              </Typography>
            </Box>

            {sucesso && (
              <Alert
                severity="success"
                sx={{
                  mb: 3,
                  borderRadius: 2,
                  bgcolor: 'rgba(111, 166, 123, 0.14)',
                  color: '#3D2B24',
                }}
              >
                Evento cadastrado com sucesso!
              </Alert>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <TextField
                {...register('nome')}
                label="Nome do Evento"
                fullWidth
                margin="normal"
                error={!!errors.nome}
                helperText={errors.nome?.message}
              />

              <TextField
                {...register('data')}
                label="Data"
                type="date"
                fullWidth
                margin="normal"
                slotProps={{ inputLabel: { shrink: true } }}
                error={!!errors.data}
                helperText={errors.data?.message}
              />

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 2 }}>
                <TextField
                  {...register('horaInicio')}
                  label="Hora de Início"
                  type="time"
                  fullWidth
                  slotProps={{ inputLabel: { shrink: true } }}
                  error={!!errors.horaInicio}
                  helperText={errors.horaInicio?.message}
                />
                <TextField
                  {...register('horaFim')}
                  label="Hora Final"
                  type="time"
                  fullWidth
                  slotProps={{ inputLabel: { shrink: true } }}
                  error={!!errors.horaFim}
                  helperText={errors.horaFim?.message}
                />
              </Stack>

              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                sx={{
                  mt: 4,
                  py: 1.5,
                  borderRadius: 6,
                  fontWeight: 700,
                  bgcolor: '#F29188',
                  color: '#FFFFFF',
                  boxShadow: '0 4px 14px rgba(242, 145, 136, 0.4)',
                  '&:hover': { bgcolor: '#D97268' },
                }}
              >
                SALVAR EVENTO
              </Button>
            </form>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}