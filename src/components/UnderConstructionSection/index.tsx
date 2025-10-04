import { Stack } from '@mui/material';

import Typography from '../Typography';

const UnderConstructionSection = () => {
  return (
    <Stack justifyContent="center" alignItems="center" height="100%">
      <Stack gap={2} textAlign="center">
        <Typography variant="h4">We apologize for the inconvenience.</Typography>
        <Typography variant="h4">This page is currently under construction and will be live soon.</Typography>
        <Typography variant="h4">Thank you for your patience!</Typography>
      </Stack>
    </Stack>
  );
};

export default UnderConstructionSection;
