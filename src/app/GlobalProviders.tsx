import type { ReactNode } from 'react';
import { Provider } from 'react-redux';

// import appStore from '../store';
import store from '../store/store';
import MuiProviders from './MuiProviders';

interface GlobalProvidersProps {
  children: ReactNode;
}

const GlobalProviders = ({ children }: GlobalProvidersProps) => {
  return (
    <Provider store={store}>
      <MuiProviders>{children}</MuiProviders>
    </Provider>
  );
};

export default GlobalProviders;
