import { useQuery } from '@tanstack/react-query';
import { useCallback } from 'react';
import { NavigationResponse, HateoasLink } from 'shared-ui';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export function useNavigationLinks() {
  const { isAuthenticated, user } = useAuth();

  const query = useQuery<NavigationResponse>({
    queryKey: ['navigation-links', user?.role],
    queryFn: async () => {
      const { data } = await api.get<NavigationResponse>('/Navigation/links');
      return data;
    },
    // Só dispara quando o Admin estiver autenticado
    enabled: isAuthenticated,
    // Garante que será chamado APENAS UMA VEZ durante a sessão
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  /**
   * Busca um endpoint pelo 'rel' do HATEOAS (ex: 'eventos-criar-post')
   * e converte o href completo em rota relativa para passar pelo proxy seguro.
   */
  const getEndpoint = useCallback(
    (rel: string): { url: string; method: HateoasLink['method']; allowed: boolean } | null => {
      const link = query.data?.links.find((item) => item.rel === rel);
      if (!link) return null;

      // Extrai o path após '/api' (ex: 'https://portal-por-elas/dev/api/Eventos' -> '/Eventos')
      const apiSplit = link.href.split('/api');
      const relativeUrl = apiSplit.length > 1 ? apiSplit[1] : link.href;

      const userRole = user?.role || 'Public';
      const allowed =
        link.allowedRoles.includes('Public') ||
        link.allowedRoles.includes('Authenticated') ||
        link.allowedRoles.includes(userRole);

      return {
        url: relativeUrl,
        method: link.method,
        allowed,
      };
    },
    [query.data, user?.role]
  );

  return {
    navigation: query.data,
    links: query.data?.links ?? [],
    isLoadingLinks: query.isLoading,
    getEndpoint,
  };
}