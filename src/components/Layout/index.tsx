import type { ReactNode } from 'react';

import SideBar from './Sidebar';
import { layoutClasses, MainContent, Root } from './styled';

export interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <Root>
      <SideBar />
      <MainContent className={layoutClasses.mainContent}>{children}</MainContent>
    </Root>
  );
};

export default Layout;
