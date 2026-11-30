import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import {
  AuthResponse,
  LoginRequest,
  ForgotPasswordRequest,
  UpdatePasswordRequest,
  extractApiErrorMessage,
  useToast,
} from 'shared-ui';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNavigationLinks } from './useNavigationLinks';

export function useLoginMutation() {
  const router = useRouter();
  const { setSession } = useAuth();
  const { showToast } = useToast();
  const { getEndpoint } = useNavigationLinks();

  return useMutation({
    mutationFn: async (payload: LoginRequest) => {
      const endpoint = getEndpoint('auth-login-post');
      const url = endpoint?.url || '/Auth/login';
      const { data } = await api.post<AuthResponse>(url, payload);
      return data;
    },
    onSuccess: (data) => {
      setSession(data);
      showToast(`Bem-vinda, ${data.name}!`, 'success');
      router.push('/dashboard');
    },
    onError: (error) => {
      showToast(extractApiErrorMessage(error), 'error');
    },
  });
}

export function useLogoutMutation() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { clearSession } = useAuth();
  const { showToast } = useToast();
  const { getEndpoint } = useNavigationLinks();

  return useMutation({
    mutationFn: async () => {
      const endpoint = getEndpoint('auth-revoke-post');
      const url = endpoint?.url || '/Auth/revoke';
      await api.post(url);
    },
    onSettled: () => {
      clearSession();
      queryClient.clear();
      showToast('Sessão encerrada com segurança.', 'info');
      router.push('/');
    },
  });
}

export function useForgotPasswordMutation() {
  const { showToast } = useToast();
  const { getEndpoint } = useNavigationLinks();

  return useMutation({
    mutationFn: async (payload: ForgotPasswordRequest) => {
      const endpoint = getEndpoint('user-forgotpassword-post');
      const url = endpoint?.url || '/User/forgot-password';
      await api.post(url, payload);
    },
    onSuccess: () => {
      showToast('Senha temporária enviada para o seu e-mail!', 'success');
    },
    onError: (error) => {
      showToast(extractApiErrorMessage(error), 'error');
    },
  });
}

export function useUpdatePasswordMutation() {
  const router = useRouter();
  const { showToast } = useToast();
  const { getEndpoint } = useNavigationLinks();

  return useMutation({
    mutationFn: async (payload: UpdatePasswordRequest) => {
      const endpoint = getEndpoint('user-updatepassword-patch');
      const url = endpoint?.url || '/User/password';
      await api.patch(url, payload);
    },
    onSuccess: () => {
      showToast('Senha alterada com sucesso! Faça login com a nova senha.', 'success');
      router.push('/');
    },
    onError: (error) => {
      showToast(extractApiErrorMessage(error), 'error');
    },
  });
}