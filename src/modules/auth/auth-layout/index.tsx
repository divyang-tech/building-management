import type { ReactNode } from 'react';

import { Stack } from '@mui/material';

import image from '../../../assets/images/auth-screen-img.png';
import { Image, Root, SideImageContainer } from './styles';

export interface AuthLayoutProps {
  children: ReactNode;
  className?: string;
}

const AuthLayout = ({ children, className }: AuthLayoutProps) => {
  return (
    <Root direction="row" className={className}>
      <SideImageContainer>
        <Image src={image} />
      </SideImageContainer>
      <Stack flex={1} px={44} py={25}>
        {children}
      </Stack>
    </Root>
  );
};
export default AuthLayout;
