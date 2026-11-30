'use client';

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  Alert,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  FormHelperText,
  OutlinedInput,
  Chip,
} from '@mui/material';
import Face3Icon from '@mui/icons-material/Face3';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useRouter } from 'next/navigation';
import { cadastroSchema, CadastroForm } from '../../schemas/cadastroSchema';

const MOCK_EVENTOS = [
  { id: 'evt-1', nome: 'Ação Social Centro' },
  { id: 'evt-2', nome: 'Por Elas - Bairro Sul' },
];
const SERVICOS = [
  'Manicure e Pedicure',
  'Corte e Escova',
  'Coloração e Hidratação',
  'Limpeza de Pele',
  'Design de Sobrancelhas',
];

export default function CadastroPage() {
  const router = useRouter();
  const [sucesso, setSucesso] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<CadastroForm>({
    resolver: zodResolver(cadastroSchema),
    defaultValues: { eventoId: '', servicos: [] },
  });

  const onSubmit = (data: CadastroForm) => {
    console.log('Mulher enviada para a fila:', data);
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
          <Box
            sx={{
              height: 6,
              background: 'linear-gradient(90deg, #6FA67B 0%, #F29188 100%)',
            }}
          />

          <Box sx={{ p: { xs: 3, sm: 4 } }}>
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  bgcolor: 'rgba(111, 166, 123, 0.14)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 1.5,
                }}
              >
                <Face3Icon sx={{ fontSize: 32, color: '#6FA67B' }} />
              </Box>
              <Typography variant="h5" sx={{ color: '#3D2B24', fontWeight: 700 }}>
                Cadastrar Mulher na Fila
              </Typography>
              <Typography variant="body2" sx={{ color: '#75635C', mt: 0.5 }}>
                Preencha os dados e selecione os atendimentos desejados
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
                Cadastro realizado com sucesso!
              </Alert>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <TextField
                select
                {...register('eventoId')}
                label="Evento"
                fullWidth
                margin="normal"
                error={!!errors.eventoId}
                helperText={errors.eventoId?.message}
                defaultValue=""
              >
                {MOCK_EVENTOS.map((evt) => (
                  <MenuItem key={evt.id} value={evt.id}>
                    {evt.nome}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                {...register('nomeMulher')}
                label="Nome da Mulher"
                fullWidth
                margin="normal"
                error={!!errors.nomeMulher}
                helperText={errors.nomeMulher?.message}
              />

              <FormControl fullWidth margin="normal" error={!!errors.servicos}>
                <InputLabel>Serviços</InputLabel>
                <Controller
                  name="servicos"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      multiple
                      input={<OutlinedInput label="Serviços" />}
                      renderValue={(selected) => (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                          {selected.map((value) => (
                            <Chip
                              key={value}
                              label={value}
                              size="small"
                              sx={{
                                bgcolor: 'rgba(111, 166, 123, 0.16)',
                                color: '#3D2B24',
                                fontWeight: 600,
                              }}
                            />
                          ))}
                        </Box>
                      )}
                    >
                      {SERVICOS.map((servico) => (
                        <MenuItem key={servico} value={servico}>
                          {servico}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
                <FormHelperText>{errors.servicos?.message}</FormHelperText>
              </FormControl>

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
                  bgcolor: '#6FA67B',
                  color: '#FFFFFF',
                  boxShadow: '0 4px 14px rgba(111, 166, 123, 0.35)',
                  '&:hover': { bgcolor: '#568761' },
                }}
              >
                ADICIONAR À FILA
              </Button>
            </form>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}