import axios from 'axios';

const HTTP_STATUS_MESSAGES: Record<number, string> = {
  400: 'Dados inválidos. Verifique os campos preenchidos e tente novamente.',
  401: 'E-mail ou senha incorretos, ou sua sessão expirou.',
  403: 'Você não tem permissão para realizar esta ação.',
  404: 'O registro solicitado não foi encontrado.',
  409: 'Já existe um cadastro com essas informações.',
  422: 'Não foi possível processar os dados enviados.',
  429: 'Muitas tentativas seguidas. Aguarde alguns instantes e tente novamente.',
  500: 'Ocorreu uma instabilidade no servidor. Tente novamente em instantes.',
  502: 'Serviço temporariamente indisponível. Verifique se o servidor está ativo.',
};

export function extractApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error) && !error.response) {
    return 'Não foi possível conectar ao servidor. Verifique sua conexão.';
  }

  if (axios.isAxiosError(error) && error.response) {
    const { status, data } = error.response;

    if (typeof data === 'string' && data.trim().length > 0 && !data.startsWith('<!DOCTYPE')) {
      return data;
    }

    if (data && typeof data === 'object') {
      const payload = data as Record<string, any>;

      // 1. Campo 'error' retornado pelo seu ErrorHandlingMiddleware
      if (typeof payload.error === 'string' && payload.error.trim().length > 0) {
        return payload.error;
      }

      // 2. Erros dos Validators do ASP.NET / FluentValidation ({ errors: { Campo: ["Mensagem"] } })
      if (payload.errors && typeof payload.errors === 'object') {
        const firstField = Object.keys(payload.errors)[0];
        const fieldErrors = payload.errors[firstField];
        if (Array.isArray(fieldErrors) && fieldErrors.length > 0) {
          return fieldErrors[0];
        }
      }

      // 3. Fallback para ProblemDetails (detail ou message)
      const fallbackMsg = payload.message || payload.detail;
      if (typeof fallbackMsg === 'string' && fallbackMsg.trim().length > 0) {
        return fallbackMsg;
      }
    }

    // 4. Tradução amigável caso o status venha sem corpo (ex: 401/403 do [Authorize])
    if (status && HTTP_STATUS_MESSAGES[status]) {
      return HTTP_STATUS_MESSAGES[status];
    }
  }

  return 'Ocorreu um erro inesperado. Tente novamente.';
}