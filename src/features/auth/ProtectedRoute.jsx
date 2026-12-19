import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { bootstrapSession } from './authSlice';

export default function ProtectedRoute({ children }) {
  const dispatch = useDispatch();
  const location = useLocation();
  const { isAuthenticated, bootstrapped } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!bootstrapped) {
      dispatch(bootstrapSession());
    }
  }, [bootstrapped, dispatch]);

  if (!bootstrapped) {
    return (
      <div className="adm-boot-screen">
        <div className="adm-boot-card">
          <div className="adm-spinner" />
          <p>Verifying encrypted admin session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
    );
  }

  return children || <Outlet />;
}
