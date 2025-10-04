import type { TabsProps } from '@mui/material';

import { StyledTabs } from './styles';

export interface Props extends TabsProps {}

const Tabs = (props: Props) => {
  return <StyledTabs {...props} />;
};

export default Tabs;
