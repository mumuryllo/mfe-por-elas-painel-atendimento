'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Container,
  Typography,
  Box,
  Divider,
  Stack,
  Dialog,
  DialogContent,
  Avatar,
  Zoom,
  Chip,
  Paper,
} from '@mui/material';
import styled, { keyframes, css } from 'styled-components';
import {
  announceClientCall,
  MulherAtendimento,
  playGentleChime,
  StatusAtendimento,
  unlockPanelAudio,
} from 'shared-ui';
import CampaignIcon from '@mui/icons-material/Campaign';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import TouchAppRoundedIcon from '@mui/icons-material/TouchAppRounded';

// Animações
const fadeSlideUp = keyframes`
  from { opacity: 0; transform: translateY(20px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const pulseGlow = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(242, 145, 136, 0.55); }
  70% { box-shadow: 0 0 0 24px rgba(242, 145, 136, 0); }
  100% { box-shadow: 0 0 0 0 rgba(242, 145, 136, 0); }
`;

const liveDotPulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.45); opacity: 0.45; }
`;

const floatSlow = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-4px); }
`;

const snipTop = keyframes`
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-18deg); }
`;

const snipBottom = keyframes`
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(18deg); }
`;

const brushStroke = keyframes`
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  50% { transform: translate(4px, -3px) rotate(-12deg); }
`;

const sparklePulse = keyframes`
  0%, 100% { opacity: 0.35; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1.2); }
`;

const dropBounce = keyframes`
  0%, 100% { transform: translateY(0); opacity: 0.75; }
  50% { transform: translateY(4px); opacity: 1; }
`;

const AnimatedCardWrapper = styled(Box)`
  animation: ${fadeSlideUp} 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
`;

const LivePulseDot = styled(Box)`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: #6FA67B;
  animation: ${liveDotPulse} 1.6s ease-in-out infinite;
`;

const PulsingAvatar = styled(Avatar)`
  animation: ${pulseGlow} 2s infinite;
  background-color: #F29188 !important;
  width: 96px !important;
  height: 96px !important;
  margin: 0 auto 16px auto;
`;

const ServiceAvatarContainer = styled(Box)<{ $isActive: boolean }>`
  width: 70px;
  height: 70px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: ${({ $isActive }) =>
    $isActive
      ? 'linear-gradient(135deg, rgba(242, 145, 136, 0.22) 0%, rgba(111, 166, 123, 0.22) 100%)'
      : 'rgba(242, 145, 136, 0.12)'};
  border: 2px solid ${({ $isActive }) => ($isActive ? '#6FA67B' : 'rgba(242, 145, 136, 0.38)')};
  animation: ${({ $isActive }) =>
    $isActive
      ? css`
          ${floatSlow} 2.8s ease-in-out infinite
        `
      : 'none'};

  .scissor-top {
    transform-origin: 24px 24px;
    animation: ${snipTop} 1.3s ease-in-out infinite;
  }
  .scissor-bottom {
    transform-origin: 24px 24px;
    animation: ${snipBottom} 1.3s ease-in-out infinite;
  }
  .brush-tool {
    transform-origin: 32px 14px;
    animation: ${brushStroke} 1.6s ease-in-out infinite;
  }
  .sparkle-item {
    transform-origin: center;
    animation: ${sparklePulse} 1.8s ease-in-out infinite;
  }
  .drop-item {
    animation: ${dropBounce} 1.5s ease-in-out infinite;
  }
`;

function ServiceAnimatedAvatar({
  serviceName,
  isActive,
}: {
  serviceName: string;
  isActive: boolean;
}) {
  const normalized = serviceName.toLowerCase();

  if (normalized.includes('corte') || normalized.includes('escova')) {
    return (
      <ServiceAvatarContainer $isActive={isActive}>
        <svg width="38" height="38" viewBox="0 0 48 48" fill="none">
          <g className="scissor-top">
            <circle cx="13" cy="15" r="5" stroke="#D97268" strokeWidth="3" />
            <path d="M17.5 17.5L38 32" stroke="#3D2B24" strokeWidth="3" strokeLinecap="round" />
          </g>
          <g className="scissor-bottom">
            <circle cx="13" cy="33" r="5" stroke="#6FA67B" strokeWidth="3" />
            <path d="M17.5 30.5L38 16" stroke="#3D2B24" strokeWidth="3" strokeLinecap="round" />
          </g>
          <circle cx="24" cy="24" r="2.2" fill="#F29188" />
        </svg>
      </ServiceAvatarContainer>
    );
  }

  if (normalized.includes('manicure') || normalized.includes('pedicure')) {
    return (
      <ServiceAvatarContainer $isActive={isActive}>
        <svg width="38" height="38" viewBox="0 0 48 48" fill="none">
          <rect x="11" y="23" width="14" height="16" rx="3" fill="#F29188" />
          <rect x="15" y="16" width="6" height="7" rx="1" fill="#3D2B24" />
          <g className="brush-tool">
            <path d="M28 11L36 19" stroke="#3D2B24" strokeWidth="3" strokeLinecap="round" />
            <path d="M25 22C25 20 28 19 29 21C30 23 27 25 25 24C24 23.5 25 22 25 22Z" fill="#6FA67B" />
          </g>
          <circle className="sparkle-item" cx="35" cy="30" r="2.5" fill="#6FA67B" />
        </svg>
      </ServiceAvatarContainer>
    );
  }

  if (normalized.includes('pele') || normalized.includes('limpeza')) {
    return (
      <ServiceAvatarContainer $isActive={isActive}>
        <svg width="38" height="38" viewBox="0 0 48 48" fill="none">
          <path
            d="M15 24C15 17.5 19 13 24 13C29 13 33 17.5 33 24C33 30.5 29 35 24 35C19 35 15 30.5 15 24Z"
            fill="#F7C5B8"
            stroke="#3D2B24"
            strokeWidth="2.2"
          />
          <path d="M20 23C20.8 22 21.8 22 22.5 23" stroke="#3D2B24" strokeWidth="2" strokeLinecap="round" />
          <path d="M25.5 23C26.3 22 27.3 22 28 23" stroke="#3D2B24" strokeWidth="2" strokeLinecap="round" />
          <path d="M21.5 28.5C23 30 25 30 26.5 28.5" stroke="#D97268" strokeWidth="2" strokeLinecap="round" />
          <path className="sparkle-item" d="M36 12L37 15L40 16L37 17L36 20L35 17L32 16L35 15L36 12Z" fill="#6FA67B" />
          <circle className="sparkle-item" cx="12" cy="16" r="2" fill="#F29188" />
        </svg>
      </ServiceAvatarContainer>
    );
  }

  return (
    <ServiceAvatarContainer $isActive={isActive}>
      <svg width="38" height="38" viewBox="0 0 48 48" fill="none">
        <path
          className="drop-item"
          d="M24 11C24 11 14 22.5 14 29C14 34.5 18.5 39 24 39C29.5 39 34 34.5 34 29C34 22.5 24 11 24 11Z"
          fill="#6FA67B"
        />
        <path
          d="M20 29C20 31.5 21.8 33.5 24 33.5"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle className="sparkle-item" cx="35" cy="15" r="2.5" fill="#F29188" />
      </svg>
    </ServiceAvatarContainer>
  );
}

function getServiceBadgeProps(status: StatusAtendimento) {
  if (status === 'Atendida') {
    return {
      label: 'Em Atendimento',
      icon: <AutoAwesomeIcon sx={{ fontSize: 15, color: '#3E6B48 !important' }} />,
      sx: {
        bgcolor: 'rgba(111, 166, 123, 0.2)',
        color: '#3E6B48',
        border: '1px solid rgba(111, 166, 123, 0.45)',
      },
    };
  }
  if (status === 'Finalizado') {
    return {
      label: 'Finalizado',
      icon: <CheckCircleRoundedIcon sx={{ fontSize: 15, color: '#5A6E63 !important' }} />,
      sx: {
        bgcolor: 'rgba(61, 43, 36, 0.08)',
        color: '#5A6E63',
        textDecoration: 'line-through',
      },
    };
  }
  return {
    label: 'Aguardando',
    icon: <AccessTimeRoundedIcon sx={{ fontSize: 15, color: '#B84A3F !important' }} />,
    sx: {
      bgcolor: 'rgba(242, 145, 136, 0.18)',
      color: '#B84A3F',
      border: '1px solid rgba(242, 145, 136, 0.4)',
    },
  };
}

function QueueClientCard({
  client,
  isActiveSection,
}: {
  client: MulherAtendimento;
  isActiveSection: boolean;
}) {
  const highlightedService =
    client.servicos.find((s) => s.status === 'Atendida')?.nome ||
    client.servicos.find((s) => s.status === 'Aguardando atendimento')?.nome ||
    client.servicos[0]?.nome ||
    '';

  return (
    <Paper
      elevation={isActiveSection ? 3 : 1}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 4,
        p: { xs: 2.5, sm: 3 },
        bgcolor: isActiveSection ? 'rgba(255, 255, 255, 0.96)' : 'rgba(255, 255, 255, 0.88)',
        backdropFilter: 'blur(10px)',
        border: isActiveSection
          ? '1px solid rgba(242, 145, 136, 0.35)'
          : '1px solid rgba(111, 166, 123, 0.22)',
        borderLeft: `8px solid ${isActiveSection ? '#F29188' : '#6FA67B'}`,
        boxShadow: isActiveSection
          ? '0 12px 30px rgba(242, 145, 136, 0.2)'
          : '0 4px 16px rgba(61, 43, 36, 0.05)',
        transition: 'all 0.3s ease',
      }}
    >
      <Stack direction="row" spacing={2.5} sx={{ alignItems: 'center' }}>
        <ServiceAnimatedAvatar serviceName={highlightedService} isActive={isActiveSection} />

        <Box sx={{ flex: 1 }}>
          <Typography
            variant={isActiveSection ? 'h4' : 'h5'}
            sx={{
              color: '#3D2B24',
              fontWeight: 700,
              lineHeight: 1.2,
              mb: 1.25,
            }}
          >
            {client.nome}
          </Typography>

          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
            {client.servicos.map((servico) => {
              const badge = getServiceBadgeProps(servico.status);
              return (
                <Chip
                  key={servico.id}
                  icon={badge.icon}
                  label={`${servico.nome} • ${badge.label}`}
                  size="small"
                  sx={{
                    fontWeight: 700,
                    px: 0.5,
                    ...badge.sx,
                  }}
                />
              );
            })}
          </Stack>
        </Box>
      </Stack>
    </Paper>
  );
}

interface ChamadaAlerta {
  nomeMulher: string;
  servicoNome: string;
}

const INITIAL_CLIENTS: MulherAtendimento[] = [
  {
    id: '1',
    eventoId: 'evt-1',
    nome: 'Ana Clara Souza',
    servicos: [
      { id: 's-1', nome: 'Corte', status: 'Atendida' },
      { id: 's-2', nome: 'Coloração', status: 'Aguardando atendimento' },
    ],
  },
  {
    id: '2',
    eventoId: 'evt-1',
    nome: 'Mariana Fernandes',
    servicos: [
      { id: 's-3', nome: 'Manicure e Pedicure', status: 'Aguardando atendimento' },
    ],
  },
  {
    id: '3',
    eventoId: 'evt-1',
    nome: 'Beatriz Lima',
    servicos: [
      { id: 's-4', nome: 'Limpeza de Pele', status: 'Aguardando atendimento' },
    ],
  },
];

export default function WaitingRoomPage() {
  const [clients, setClients] = useState<MulherAtendimento[]>(INITIAL_CLIENTS);
  const [chamadaAtual, setChamadaAtual] = useState<ChamadaAlerta | null>(null);
  const [audioReady, setAudioReady] = useState(false);
  const simulatedRef = useRef(false);

  const activeClients = clients.filter((c) =>
    c.servicos.some((s) => s.status === 'Atendida')
  );
  const waitingList = clients.filter(
    (c) =>
      !c.servicos.some((s) => s.status === 'Atendida') &&
      c.servicos.some((s) => s.status === 'Aguardando atendimento')
  );

  const handleStartPanel = async () => {
    const unlocked = await unlockPanelAudio();
    setAudioReady(true);
    if (unlocked) {
      playGentleChime();
    }
  };

  // Inicia a chamada simulada somente após o painel ser iniciado com áudio liberado
  useEffect(() => {
    if (!audioReady) return;

    const timerEntrada = setTimeout(() => {
      if (simulatedRef.current) return;
      simulatedRef.current = true;

      setClients((prev) =>
        prev.map((client) => {
          if (client.id === '2') {
            const targetService = client.servicos[0];
            setChamadaAtual({
              nomeMulher: client.nome,
              servicoNome: targetService.nome,
            });
            return {
              ...client,
              servicos: client.servicos.map((s) =>
                s.id === targetService.id ? { ...s, status: 'Atendida' } : s
              ),
            };
          }
          return client;
        })
      );
    }, 3000);

    return () => clearTimeout(timerEntrada);
  }, [audioReady]);

  // Dispara sino + voz feminina natural 3 vezes automaticamente
  useEffect(() => {
    if (!chamadaAtual) return;

    const cancelRef = { cancelled: false };

    const runAnnouncement = async () => {
      await announceClientCall(
        chamadaAtual.nomeMulher,
        chamadaAtual.servicoNome,
        cancelRef
      );

      if (!cancelRef.cancelled) {
        setChamadaAtual(null);
      }
    };

    runAnnouncement();

    return () => {
      cancelRef.cancelled = true;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [chamadaAtual]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#FDFBF9',
        position: 'relative',
        overflowX: 'hidden',
      }}
    >
      {/* Tela inicial de toque único para liberar o áudio no navegador */}
      {!audioReady && (
        <Box
          onClick={handleStartPanel}
          sx={{
            position: 'fixed',
            inset: 0,
            zIndex: 1300,
            bgcolor: 'rgba(253, 251, 249, 0.94)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            p: 3,
          }}
        >
          <Paper
            elevation={4}
            sx={{
              maxWidth: 460,
              width: '100%',
              borderRadius: 5,
              overflow: 'hidden',
              textAlign: 'center',
              boxShadow: '0 20px 50px rgba(242, 145, 136, 0.25)',
            }}
          >
            <Box
              sx={{
                height: 8,
                background: 'linear-gradient(90deg, #F29188 0%, #6FA67B 100%)',
              }}
            />
            <Box sx={{ p: 5 }}>
              <Box
                component="img"
                src="/assets/logo-por-elas.png"
                alt="Projeto Por Elas"
                sx={{ width: 170, height: 'auto', mb: 2.5 }}
              />
              <Typography variant="h4" sx={{ color: '#3D2B24', fontWeight: 800, mb: 1 }}>
                Painel de Chamadas
              </Typography>
              <Chip
                icon={<TouchAppRoundedIcon sx={{ color: '#FFFFFF !important' }} />}
                label="Toque na tela para iniciar o painel"
                sx={{
                  bgcolor: '#F29188',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  py: 2.6,
                  px: 1.5,
                  borderRadius: 6,
                  boxShadow: '0 6px 18px rgba(242, 145, 136, 0.45)',
                }}
              />
            </Box>
          </Paper>
        </Box>
      )}

      {/* Marca d'água da Logo em destaque no fundo */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          zIndex: 0,
          overflow: 'hidden',
        }}
      >
        <Box
          component="img"
          src="/assets/logo-por-elas.png"
          alt=""
          sx={{
            width: { xs: '85vw', sm: 520, md: 600 },
            maxWidth: 640,
            height: 'auto',
            opacity: 0.09,
            filter: 'saturate(1.1)',
            userSelect: 'none',
          }}
        />
      </Box>

      {/* Conteúdo principal */}
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            height: 8,
            background: 'linear-gradient(90deg, #F29188 0%, #6FA67B 100%)',
          }}
        />

        {/* Cabeçalho acolhedor com mini logo */}
        <Box
          sx={{
            bgcolor: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            py: 2.5,
            px: 3,
            borderBottom: '2px solid rgba(111, 166, 123, 0.22)',
            boxShadow: '0 4px 20px rgba(61, 43, 36, 0.04)',
            mb: 5,
          }}
        >
          <Container maxWidth="md">
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              sx={{ alignItems: 'center', justifyContent: 'center' }}
            >
              <Box
                component="img"
                src="/assets/logo-por-elas.png"
                alt="Projeto Por Elas"
                sx={{ width: 54, height: 'auto', borderRadius: 1.5 }}
              />
              <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
                <Typography
                  variant="h4"
                  sx={{ color: '#3D2B24', fontWeight: 800, letterSpacing: 0.3, lineHeight: 1.15 }}
                >
                  Projeto Por Elas
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{ color: '#6FA67B', fontWeight: 600, letterSpacing: 0.3 }}
                >
                  Acompanhe sua vez no painel • A flor mais bela
                </Typography>
              </Box>
            </Stack>
          </Container>
        </Box>

        <Container maxWidth="md">
          {/* Seção: Em Atendimento Agora */}
          <Box sx={{ mb: 6 }}>
            <Stack direction="row" sx={{ justifyContent: 'center', mb: 3 }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.25,
                  bgcolor: 'rgba(111, 166, 123, 0.16)',
                  border: '1px solid rgba(111, 166, 123, 0.35)',
                  borderRadius: 6,
                  px: 2.5,
                  py: 1,
                }}
              >
                <LivePulseDot />
                <Typography
                  variant="subtitle2"
                  sx={{
                    color: '#3E6B48',
                    fontWeight: 800,
                    letterSpacing: 1.2,
                  }}
                >
                  EM ATENDIMENTO AGORA
                </Typography>
              </Box>
            </Stack>

            <Stack spacing={2.5}>
              {activeClients.length > 0 ? (
                activeClients.map((client) => (
                  <AnimatedCardWrapper key={`active-${client.id}`}>
                    <QueueClientCard client={client} isActiveSection={true} />
                  </AnimatedCardWrapper>
                ))
              ) : (
                <Typography sx={{ color: '#75635C', textAlign: 'center' }}>
                  Nenhum atendimento no momento.
                </Typography>
              )}
            </Stack>
          </Box>

          <Divider sx={{ borderColor: 'rgba(242, 145, 136, 0.35)', mb: 4 }} />

          {/* Seção: Próximas da Fila */}
          <Box sx={{ pb: 8 }}>
            <Stack
              direction="row"
              sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 3 }}
            >
              <Typography variant="h6" sx={{ color: '#3D2B24', fontWeight: 700 }}>
                Próximas da Fila
              </Typography>
              <Chip
                label={`${waitingList.length} ${waitingList.length === 1 ? 'aguardando' : 'aguardando'}`}
                size="small"
                sx={{
                  bgcolor: 'rgba(242, 145, 136, 0.16)',
                  color: '#B84A3F',
                  fontWeight: 700,
                }}
              />
            </Stack>

            <Stack spacing={2}>
              {waitingList.length > 0 ? (
                waitingList.map((client) => (
                  <AnimatedCardWrapper key={`waiting-${client.id}`}>
                    <QueueClientCard client={client} isActiveSection={false} />
                  </AnimatedCardWrapper>
                ))
              ) : (
                <Typography sx={{ color: '#75635C' }}>
                  A fila está vazia no momento.
                </Typography>
              )}
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* MODAL DE DESTAQUE - CHAMA 3 VEZES COM VOZ FEMININA NATURAL */}
      <Dialog
        open={!!chamadaAtual}
        slots={{ transition: Zoom }}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: 5,
              overflow: 'hidden',
              textAlign: 'center',
              border: '3px solid #F29188',
              bgcolor: '#FDFBF9',
              boxShadow: '0 24px 60px rgba(242, 145, 136, 0.38)',
            },
          },
        }}
      >
        <Box
          sx={{
            height: 8,
            background: 'linear-gradient(90deg, #F29188 0%, #6FA67B 100%)',
          }}
        />
        <DialogContent sx={{ p: { xs: 3, sm: 5 } }}>
          <PulsingAvatar>
            <CampaignIcon sx={{ fontSize: 48, color: '#FFF' }} />
          </PulsingAvatar>

          <Typography
            variant="h4"
            sx={{ color: '#D97268', mb: 1, fontWeight: 800, letterSpacing: 0.6 }}
          >
            CHEGOU SUA VEZ!
          </Typography>

          {chamadaAtual && (
            <>
              <Typography
                variant="h3"
                sx={{ color: '#3D2B24', fontWeight: 800, my: 3 }}
              >
                {chamadaAtual.nomeMulher}
              </Typography>
              <Box
                sx={{
                  p: 2.5,
                  bgcolor: '#FFFFFF',
                  borderRadius: 3,
                  borderLeft: '6px solid #6FA67B',
                  boxShadow: '0 4px 16px rgba(61, 43, 36, 0.06)',
                }}
              >
                <Typography variant="h6" sx={{ color: '#75635C', fontWeight: 400 }}>
                  Por favor, dirija-se ao atendimento de:
                </Typography>
                <Typography variant="h5" sx={{ color: '#3E6B48', fontWeight: 800, mt: 0.5 }}>
                  {chamadaAtual.servicoNome}
                </Typography>
              </Box>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}