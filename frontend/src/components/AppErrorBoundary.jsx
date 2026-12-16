import React from 'react';
import { isChunkLoadError, triggerChunkReloadOnce } from '../utils/chunkRecovery';

export class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, isChunkError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      isChunkError: isChunkLoadError(error),
      errorMessage: String(error?.message || error || ''),
    };
  }

  componentDidCatch(error) {
    if (isChunkLoadError(error)) {
      triggerChunkReloadOnce();
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { isChunkError, errorMessage } = this.state;

    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#F6F7F5',
          padding: '24px',
          fontFamily: "'IBM Plex Sans', system-ui, -apple-system, sans-serif",
          color: '#1E2420',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '460px',
            background: '#FFFFFF',
            border: '1px solid rgba(30, 36, 32, 0.12)',
            borderRadius: '14px',
            padding: '28px',
            boxShadow: '0 12px 32px rgba(17, 24, 20, 0.08)',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '4px 10px',
              borderRadius: '999px',
              background: 'rgba(45, 106, 79, 0.1)',
              color: '#2D6A4F',
              fontSize: '0.75rem',
              fontWeight: 600,
              marginBottom: '14px',
            }}
          >
            Pulso RMM · Atualização do Painel
          </div>

          <h1
            style={{
              margin: '0 0 10px',
              fontSize: '1.2rem',
              fontWeight: 700,
              color: '#1E2420',
            }}
          >
            {isChunkError
              ? 'Nova versão do painel disponível'
              : 'Não foi possível renderizar esta tela'}
          </h1>

          <p
            style={{
              margin: '0 0 18px',
              fontSize: '0.9rem',
              lineHeight: 1.55,
              color: '#526056',
            }}
          >
            {isChunkError
              ? 'O servidor recebeu uma atualização enquanto esta aba estava aberta. Recarregue o painel para baixar os arquivos mais recentes.'
              : 'Ocorreu uma falha inesperada ao carregar este módulo. Clique abaixo para recarregar o painel com segurança.'}
          </p>

          {!isChunkError && errorMessage && (
            <div
              style={{
                marginBottom: '18px',
                padding: '10px 12px',
                borderRadius: '8px',
                background: '#F6F7F5',
                border: '1px solid rgba(30, 36, 32, 0.09)',
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '0.76rem',
                color: '#526056',
                wordBreak: 'break-word',
              }}
            >
              {errorMessage}
            </div>
          )}

          <button
            type="button"
            onClick={this.handleReload}
            style={{
              width: '100%',
              padding: '11px 16px',
              border: 'none',
              borderRadius: '8px',
              background: '#2D6A4F',
              color: '#FFFFFF',
              fontSize: '0.9rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Recarregar painel
          </button>
        </div>
      </div>
    );
  }
}
