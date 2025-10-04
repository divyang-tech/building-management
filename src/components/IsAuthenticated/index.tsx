import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import routes from '../../routes/routes';
import type { RootState } from '../../store/reducers';
// import type { RootState } from '../../store/types';

const IsAuthenticated: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = useSelector((state: RootState) => state.auth.session?.token);
  const navigate = useNavigate();
  useEffect(() => {
    console.log('Token in IsAuthenticated:', token);
    if (token) {
      navigate(routes.overview.absolutePath, { replace: true });
      return;
    }
  }, [navigate, token]);
  return <>{children}</>;
};

export default IsAuthenticated;
