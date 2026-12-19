import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
            background: '#f8fafd',
            color: '#0b2a5b',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          <div
            style={{
              maxWidth: '480px',
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              padding: '28px',
              boxShadow: '0 12px 32px rgba(11, 42, 91, 0.08)',
              textAlign: 'center',
            }}
          >
            <h1 style={{ fontSize: '22px', marginBottom: '10px' }}>
              Gurukrupa Global Trading
            </h1>
            <p style={{ color: '#475569', fontSize: '14.5px', marginBottom: '18px' }}>
              Something went wrong while loading this page. Please reload or return to the home page.
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              style={{
                background: '#d6a23a',
                color: '#0b2a5b',
                border: 0,
                borderRadius: '999px',
                padding: '10px 22px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Go to Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
