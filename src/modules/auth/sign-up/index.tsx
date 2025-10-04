import { Stack } from '@mui/material';

import { UserRole } from '../../../db/auth/types';
import AuthLayout from '../auth-layout';
import AgentSignUp from './agent';

const SignUp = () => {
  const role: UserRole = 'agent' as UserRole; // This should be dynamically set based on user selection

  switch (role) {
    case UserRole.AGENT:
      return (
        <AuthLayout>
          <AgentSignUp />
        </AuthLayout>
      );
    case UserRole.AGENCY:
      return (
        <AuthLayout>
          <Stack>Client Sign Up</Stack>
        </AuthLayout>
      );
    case UserRole.BUILDER:
      return (
        <AuthLayout>
          <Stack>Client Sign Up</Stack>
        </AuthLayout>
      );
    default:
      return null;
  }
};

export default SignUp;
