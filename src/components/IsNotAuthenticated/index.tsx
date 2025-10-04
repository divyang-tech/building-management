import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import routes from '../../routes/routes';
import type { RootState } from '../../store/types';

const IsNotAuthenticated: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = useSelector((state: RootState) => state.db.auth.session?.token);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate(routes.login.absolutePath, { replace: true });
      return;
    }
  }, [navigate, token]);

  return <>{children}</>;
};

export default IsNotAuthenticated;
