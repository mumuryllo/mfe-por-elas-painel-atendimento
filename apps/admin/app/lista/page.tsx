'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Stack,
  Chip,
  Dialog,
  DialogContent,
  Zoom,
  Divider,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useRouter } from 'next/navigation';
import { MulherAtendimento, StatusAtendimento } from 'shared-ui';

const MOCK_EVENTOS = [{ id: 'evt-1', nome: 'Ação Social Centro - 12/11/2026' }];
const MOCK_MULHERES: MulherAtendimento[] = [
  {
    id: '1',
    eventoId: 'evt-1',
    nome: 'Ana Clara Souza',
    servicos: [
      { id: 's-1', nome: 'Corte', status: 'Aguardando atendimento' },
      { id: 's-2', nome: 'Coloração', status: 'Aguardando atendimento' },
    ],
  },
  {
    id: '2',
    eventoId: 'evt-1',
    nome: 'Mariana Fernandes',
    servicos: [
      { id: 's-3', nome: 'Manicure', status: 'Atendida' },
    ],
  },
];

const getStatusStyle = (status: StatusAtendimento) => {
  if (status === 'Aguardando atendimento') {
    return { bgcolor: 'rgba(242, 145, 136, 0.18)', color: '#B84A3F' };
  }
  if (status === 'Atendida') {
    return { bgcolor: 'rgba(138, 179, 214, 0.22)', color: '#2F5E87' };
  }
  return { bgcolor: 'rgba(111, 166, 123, 0.2)', color: '#3E6B48' };
};

export default function ListaAtendimentosPage() {
  const router = useRouter();
  const [mulheres, setMulheres] = useState<MulherAtendimento[]>(MOCK_MULHERES);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const handleServiceStatusChange = (
    mulherId: string,
    servicoId: string,
    novoStatus: StatusAtendimento,
    nomeMulher: string,
    nomeServico: string
  ) => {
    setMulheres((prev) =>
      prev.map((m) =>
        m.id === mulherId
          ? {
              ...m,
              servicos: m.servicos.map((s) =>
                s.id === servicoId ? { ...s, status: novoStatus } : s
              ),
            }
          : m
      )
    );

    setModalMessage(`${nomeMulher} (${nomeServico}) agora está: ${novoStatus}`);
    setModalOpen(true);
    setTimeout(() => setModalOpen(false), 2000);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#FDFBF9', py: 6 }}>
      <Container maxWidth="md">
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => router.push('/dashboard')}
          sx={{ mb: 2, color: '#75635C', fontWeight: 600 }}
        >
          Voltar ao Painel
        </Button>

        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h4" sx={{ color: '#3D2B24', fontWeight: 700, mb: 0.5 }}>
            Gestão de Fila por Evento
          </Typography>
          <Typography variant="body2" sx={{ color: '#75635C' }}>
            Acompanhe e atualize o status de cada serviço individualmente
          </Typography>
        </Box>

        {MOCK_EVENTOS.map((evento) => (
          <Accordion
            key={evento.id}
            defaultExpanded
            sx={{
              mb: 2,
              borderRadius: '16px !important',
              overflow: 'hidden',
              '&:before': { display: 'none' },
              boxShadow: '0 6px 20px rgba(61, 43, 36, 0.06)',
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: '#F29188' }} />}
              sx={{
                bgcolor: '#FFFFFF',
                borderBottom: '1px solid rgba(242, 145, 136, 0.2)',
                px: 3,
                py: 1,
              }}
            >
              <Typography variant="h6" sx={{ color: '#3D2B24', fontWeight: 700 }}>
                {evento.nome}
              </Typography>
            </AccordionSummary>

            <AccordionDetails sx={{ bgcolor: '#FDFBF9', p: 3 }}>
              {mulheres
                .filter((m) => m.eventoId === evento.id)
                .map((mulher) => (
                  <Box
                    key={mulher.id}
                    sx={{
                      p: 2.5,
                      mb: 2.5,
                      bgcolor: '#FFFFFF',
                      borderRadius: 3,
                      borderLeft: '6px solid #F29188',
                      boxShadow: '0 2px 10px rgba(61, 43, 36, 0.04)',
                    }}
                  >
                    <Typography variant="h6" sx={{ color: '#3D2B24', fontWeight: 700, mb: 1.5 }}>
                      {mulher.nome}
                    </Typography>

                    <Stack divider={<Divider flexItem />} spacing={1.5}>
                      {mulher.servicos.map((servico) => {
                        const statusStyle = getStatusStyle(servico.status);
                        return (
                          <Stack
                            key={servico.id}
                            direction={{ xs: 'column', sm: 'row' }}
                            spacing={1.5}
                            sx={{
                              justifyContent: 'space-between',
                              alignItems: { sm: 'center' },
                              pt: 0.5,
                            }}
                          >
                            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                              <Typography variant="body1" sx={{ color: '#3D2B24', fontWeight: 600 }}>
                                {servico.nome}
                              </Typography>
                              <Chip
                                label={servico.status}
                                size="small"
                                sx={{
                                  bgcolor: statusStyle.bgcolor,
                                  color: statusStyle.color,
                                  fontWeight: 700,
                                }}
                              />
                            </Stack>

                            <Stack direction="row" spacing={1}>
                              <Button
                                size="small"
                                variant="outlined"
                                onClick={() =>
                                  handleServiceStatusChange(
                                    mulher.id,
                                    servico.id,
                                    'Aguardando atendimento',
                                    mulher.nome,
                                    servico.nome
                                  )
                                }
                                sx={{
                                  borderRadius: 5,
                                  textTransform: 'none',
                                  fontWeight: 600,
                                  borderColor: '#F29188',
                                  color: '#D97268',
                                  '&:hover': {
                                    borderColor: '#D97268',
                                    bgcolor: 'rgba(242, 145, 136, 0.08)',
                                  },
                                }}
                              >
                                Aguardar
                              </Button>

                              <Button
                                size="small"
                                variant="outlined"
                                onClick={() =>
                                  handleServiceStatusChange(
                                    mulher.id,
                                    servico.id,
                                    'Atendida',
                                    mulher.nome,
                                    servico.nome
                                  )
                                }
                                sx={{
                                  borderRadius: 5,
                                  textTransform: 'none',
                                  fontWeight: 600,
                                  borderColor: '#7AA6C2',
                                  color: '#3B6E8C',
                                  '&:hover': {
                                    borderColor: '#3B6E8C',
                                    bgcolor: 'rgba(122, 166, 194, 0.08)',
                                  },
                                }}
                              >
                                Atender
                              </Button>

                              <Button
                                size="small"
                                variant="contained"
                                onClick={() =>
                                  handleServiceStatusChange(
                                    mulher.id,
                                    servico.id,
                                    'Finalizado',
                                    mulher.nome,
                                    servico.nome
                                  )
                                }
                                sx={{
                                  borderRadius: 5,
                                  textTransform: 'none',
                                  fontWeight: 700,
                                  bgcolor: '#6FA67B',
                                  color: '#FFFFFF',
                                  '&:hover': { bgcolor: '#568761' },
                                }}
                              >
                                Finalizar
                              </Button>
                            </Stack>
                          </Stack>
                        );
                      })}
                    </Stack>
                  </Box>
                ))}
            </AccordionDetails>
          </Accordion>
        ))}

        <Dialog
          open={modalOpen}
          slots={{ transition: Zoom }}
          slotProps={{
            paper: {
              sx: {
                borderRadius: 4,
                p: 2,
                textAlign: 'center',
                borderTop: '6px solid #6FA67B',
              },
            },
          }}
        >
          <DialogContent>
            <CheckCircleRoundedIcon sx={{ fontSize: 64, color: '#6FA67B', mb: 1.5 }} />
            <Typography variant="h5" sx={{ color: '#3D2B24', fontWeight: 700, mb: 1 }}>
              Status Atualizado!
            </Typography>
            <Typography variant="body1" sx={{ color: '#75635C' }}>
              {modalMessage}
            </Typography>
          </DialogContent>
        </Dialog>
      </Container>
    </Box>
  );
}