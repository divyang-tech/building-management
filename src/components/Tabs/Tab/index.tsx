import type { TabProps } from '@mui/material';

import { StyledTab } from './styles';

export interface Props extends TabProps {}

const Tab = (props: Props) => {
  return <StyledTab disableRipple {...props} />;
};

export default Tab;
