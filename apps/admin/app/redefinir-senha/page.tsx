'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  CircularProgress,
  Collapse,
  Stack,
} from '@mui/material';
import LockResetIcon from '@mui/icons-material/LockReset';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import { extractApiErrorMessage, useToast } from 'shared-ui';
import { api } from '../services/api';
import { useNavigationLinks } from '../hooks/useNavigationLinks';
import {
  useForgotPasswordMutation,
  useUpdatePasswordMutation,
} from '../hooks/useAuthMutations';
import { RedefinirSenhaFormData, redefinirSenhaSchema } from '@/schemas/redefinirSenhaSchema';

type ResetStep = 'email' | 'verify' | 'reset';

export default function RedefinirSenhaPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const { getEndpoint } = useNavigationLinks();

  const forgotPasswordMutation = useForgotPasswordMutation();
  const updatePasswordMutation = useUpdatePasswordMutation();

  const [step, setStep] = useState<ResetStep>('email');
  const [isVerifying, setIsVerifying] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<RedefinirSenhaFormData>({
    resolver: zodResolver(redefinirSenhaSchema),
    mode: 'onBlur',
  });

  const handleSendTemporaryPassword = async () => {
    const isEmailValid = await trigger('email');
    if (!isEmailValid) return;

    const { email } = getValues();

    forgotPasswordMutation.mutate(
      { email },
      {
        onSuccess: () => {
          setStep('verify');
        },
      }
    );
  };

  const handleVerifyTemporaryPassword = async () => {
    const isStep2Valid = await trigger(['email', 'temporaryPassword']);
    if (!isStep2Valid) return;

    const { email, temporaryPassword } = getValues();

    try {
      setIsVerifying(true);
      const loginEndpoint = getEndpoint('auth-login-post');
      const url = loginEndpoint?.url || '/Auth/login';

      await api.post(url, { email, password: temporaryPassword });

      showToast('Senha temporária validada! Agora crie sua nova senha.', 'success');
      setStep('reset');
    } catch (error) {
      showToast(extractApiErrorMessage(error), 'error');
    } finally {
      setIsVerifying(false);
    }
  };

  const onSubmit = (data: RedefinirSenhaFormData) => {
    updatePasswordMutation.mutate({
      email: data.email,
      currentPassword: data.temporaryPassword,
      newPassword: data.newPassword,
      confirmNewPassword: data.confirmNewPassword,
    });
  };

  const getStepDescription = () => {
    if (step === 'email') {
      return 'Informe seu e-mail cadastrado para receber uma senha temporária';
    }
    if (step === 'verify') {
      return 'Digite a senha temporária que enviamos para o seu e-mail';
    }
    return 'Senha temporária confirmada! Crie e confirme sua nova senha abaixo';
  };

  const isLoading =
    forgotPasswordMutation.isPending || isVerifying || updatePasswordMutation.isPending;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#FDFBF9', display: 'flex', alignItems: 'center', py: 4 }}>
      <Container maxWidth="xs">
        <Paper
          elevation={3}
          sx={{
            width: '100%',
            borderRadius: 4,
            overflow: 'hidden',
            textAlign: 'center',
            boxShadow: '0 10px 30px rgba(242, 145, 136, 0.14)',
          }}
        >
          <Box
            sx={{
              height: 6,
              background: 'linear-gradient(90deg, #F29188 0%, #6FA67B 100%)',
            }}
          />

          <Box sx={{ p: 4 }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                bgcolor: 'rgba(242, 145, 136, 0.12)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 1.5,
              }}
            >
              <LockResetIcon sx={{ fontSize: 36, color: '#F29188' }} />
            </Box>

            <Typography variant="h4" sx={{ color: '#3D2B24', fontWeight: 700, mb: 1 }}>
              Redefinir Senha
            </Typography>

            <Typography variant="body2" sx={{ color: '#75635C', mb: 3 }}>
              {getStepDescription()}
            </Typography>

            <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
              <Stack spacing={2.5}>
                <TextField
                  label="E-mail"
                  type="email"
                  fullWidth
                  disabled={step !== 'email' || isLoading}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  slotProps={{
                    input: {
                      endAdornment:
                        step !== 'email' ? (
                          <CheckCircleOutlineIcon sx={{ color: '#6FA67B' }} fontSize="small" />
                        ) : undefined,
                    },
                  }}
                  {...register('email')}
                />

                <Collapse in={step === 'verify' || step === 'reset'} unmountOnExit>
                  <TextField
                    label="Senha Temporária"
                    type="password"
                    fullWidth
                    autoFocus={step === 'verify'}
                    disabled={step === 'reset' || isLoading}
                    error={!!errors.temporaryPassword}
                    helperText={errors.temporaryPassword?.message}
                    slotProps={{
                      input: {
                        endAdornment:
                          step === 'reset' ? (
                            <CheckCircleOutlineIcon sx={{ color: '#6FA67B' }} fontSize="small" />
                          ) : undefined,
                      },
                    }}
                    {...register('temporaryPassword')}
                  />
                </Collapse>

                <Collapse in={step === 'reset'} unmountOnExit>
                  <Stack spacing={2.5}>
                    <TextField
                      label="Nova Senha"
                      type="password"
                      fullWidth
                      autoFocus
                      error={!!errors.newPassword}
                      helperText={errors.newPassword?.message}
                      {...register('newPassword')}
                    />

                    <TextField
                      label="Confirmar Nova Senha"
                      type="password"
                      fullWidth
                      error={!!errors.confirmNewPassword}
                      helperText={errors.confirmNewPassword?.message}
                      {...register('confirmNewPassword')}
                    />
                  </Stack>
                </Collapse>

                {step === 'email' && (
                  <Button
                    type="button"
                    variant="contained"
                    size="large"
                    fullWidth
                    disabled={isLoading}
                    onClick={handleSendTemporaryPassword}
                    sx={{
                      py: 1.5,
                      borderRadius: 6,
                      fontWeight: 700,
                      bgcolor: '#F29188',
                      '&:hover': { bgcolor: '#D97268' },
                    }}
                  >
                    {forgotPasswordMutation.isPending ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      'ENVIAR SENHA TEMPORÁRIA'
                    )}
                  </Button>
                )}

                {step === 'verify' && (
                  <>
                    <Button
                      type="button"
                      variant="contained"
                      size="large"
                      fullWidth
                      disabled={isLoading}
                      onClick={handleVerifyTemporaryPassword}
                      sx={{
                        py: 1.5,
                        borderRadius: 6,
                        fontWeight: 700,
                        bgcolor: '#F29188',
                        '&:hover': { bgcolor: '#D97268' },
                      }}
                    >
                      {isVerifying ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        'VALIDAR SENHA TEMPORÁRIA'
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="text"
                      size="small"
                      disabled={isLoading}
                      onClick={handleSendTemporaryPassword}
                      sx={{ color: '#6FA67B', fontWeight: 600, textTransform: 'none' }}
                    >
                      Não recebeu? Reenviar e-mail
                    </Button>
                  </>
                )}

                {step === 'reset' && (
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    disabled={isLoading}
                    sx={{
                      py: 1.5,
                      borderRadius: 6,
                      fontWeight: 700,
                      bgcolor: '#6FA67B',
                      '&:hover': { bgcolor: '#568761' },
                    }}
                  >
                    {updatePasswordMutation.isPending ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      'SALVAR NOVA SENHA'
                    )}
                  </Button>
                )}

                <Button
                  type="button"
                  variant="text"
                  size="small"
                  startIcon={<ArrowBackIcon />}
                  onClick={() => router.push('/')}
                  sx={{ color: '#75635C', fontWeight: 600, mt: 1 }}
                >
                  VOLTAR PARA O LOGIN
                </Button>
              </Stack>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}