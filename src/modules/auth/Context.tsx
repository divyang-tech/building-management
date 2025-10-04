import { createContext, useContext, useMemo, useState, type Dispatch, type SetStateAction } from 'react';

interface AuthContextProps {
  email: string;
  setEmail: Dispatch<SetStateAction<string>>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const useAuthContext = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};

function useAuthProviderValue(): AuthContextProps {
  const [email, setEmail] = useState<string>('');

  return useMemo(() => ({ email, setEmail }), [email]);
}
const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const auth = useAuthProviderValue();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};
export default AuthProvider;
