import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo, Icon } from '../../shared/components/BrandIcons';
import Button from '../../shared/components/Button';
import FormField from '../../shared/components/FormField';
import { usePageSeo } from '../../shared/hooks/usePageSeo';
import { clearAuthError, loginUser } from './authSlice';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, loading, error } = useSelector(
    (state) => state.auth
  );

  usePageSeo({
    title: 'Admin Sign In | Gurukrupa Global Trading',
    description: 'Authorized CMS portal sign in.',
    noIndex: true,
  });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const destination = location.state?.from || '/admin';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(destination, { replace: true });
    }
  }, [isAuthenticated, navigate, destination]);

  function handleSubmit(e) {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  }

  function fillDefaultCredentials() {
    dispatch(clearAuthError());
    setEmail('admin@gurukrupaglobal.in');
    setPassword('Gurukrupa@Admin2026!');
  }

  return (
    <div className="adm-login-page">
      <div className="adm-login-card">
        <div className="adm-login-brand">
          <BrandLogo variant="light" style={{ width: 64, height: 50 }} />
          <div>
            <h1>GURUKRUPA</h1>
            <p>GLOBAL TRADING &bull; ADMIN PORTAL</p>
          </div>
        </div>

        <div className="adm-login-body">
          <h2>Sign in to Dashboard</h2>
          <p className="adm-login-sub">
            Manage website content, services, gallery (up to 100 photos),
            client enquiries, RBAC, and database backups.
          </p>

          <form onSubmit={handleSubmit} className="adm-form-stack">
            <FormField
              label="Admin Email"
              name="email"
              type="email"
              required
              autoComplete="username"
              placeholder="admin@gurukrupaglobal.in"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) dispatch(clearAuthError());
              }}
            />

            <FormField
              label="Password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) dispatch(clearAuthError());
              }}
            />

            {error && (
              <div className="adm-alert adm-alert--danger" role="alert">
                {error}
              </div>
            )}

            <Button type="submit" variant="gold" loading={loading}>
              <Icon name="shield" className="adm-ico" /> Sign In Securely
            </Button>
          </form>

          {import.meta.env.DEV && (
            <div className="adm-dev-hint">
              <span>Local Dev Seed Admin:</span>
              <button
                type="button"
                className="adm-link-btn"
                onClick={fillDefaultCredentials}
              >
                Autofill Super Admin Credentials
              </button>
            </div>
          )}

          <div className="adm-login-footer">
            <Link to="/" className="adm-back-link">
              &larr; Back to Public Website
            </Link>
            <span className="adm-sec-pill">
              JWT &bull; HttpOnly Cookie &bull; RBAC &bull; AES-256-GCM
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
