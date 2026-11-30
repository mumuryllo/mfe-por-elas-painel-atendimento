import { z } from 'zod';

export const redefinirSenhaSchema = z
  .object({
    email: z.string().min(1, 'O e-mail é obrigatório.').email('Informe um e-mail válido.'),
    temporaryPassword: z.string().min(1, 'A senha temporária é obrigatória.'),
    newPassword: z
      .string()
      .min(8, 'A nova senha deve ter no mínimo 8 caracteres.')
      .regex(/[A-Z]/, 'A nova senha deve conter pelo menos uma letra maiúscula.')
      .regex(/[0-9]/, 'A nova senha deve conter pelo menos um número.')
      .regex(/[^A-Za-z0-9]/, 'A nova senha deve conter pelo menos um caractere especial.'),
    confirmNewPassword: z.string().min(1, 'Confirme a sua nova senha.'),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: 'As senhas não coincidem.',
    path: ['confirmNewPassword'],
  });

export type RedefinirSenhaFormData = z.infer<typeof redefinirSenhaSchema>;