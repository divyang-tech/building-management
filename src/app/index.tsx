import useRegisterInterceptors from '../db/request-interceptors';
import PageRouter from '../routes';
import GlobalProviders from './GlobalProviders';

function App() {
  useRegisterInterceptors();
  return (
    <GlobalProviders>
      <PageRouter />
    </GlobalProviders>
  );
}

export default App;
