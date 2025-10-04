// src/modules/manage-listings/components/Pagination/index.tsx
import { Stack, IconButton, Box } from '@mui/material';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

import Typography from '../../../../components/Typography';
import { PaginationContainer, PageButton, CurrentPageButton } from './styles';

const Pagination = () => {
  const currentPage: number = 2;
  const totalPages: number = 10;

  return (
    <PaginationContainer
      direction="row"
      justifyContent="space-between"
      alignItems="center"
    >
      <Typography variant="textSmRegular">
        Page {currentPage} of {totalPages}
      </Typography>

      <Stack direction="row" alignItems="center" gap={1}>
        <IconButton size="small" disabled={currentPage === 1}>
          <ChevronLeftIcon size={16} />
        </IconButton>

        <Typography variant="textSmRegular" sx={{ mx: 1 }}>
          Previous
        </Typography>

        <Stack direction="row" gap={1}>
          <PageButton>1</PageButton>
          <CurrentPageButton>2</CurrentPageButton>
          <PageButton>3</PageButton>
          <Typography variant="textSmRegular" sx={{ mx: 1 }}>
            ...
          </Typography>
          <PageButton>16</PageButton>
          <PageButton>17</PageButton>
        </Stack>

        <Typography variant="textSmRegular" sx={{ mx: 1 }}>
          Next
        </Typography>

        <IconButton size="small" disabled={currentPage === totalPages}>
          <ChevronRightIcon size={16} />
        </IconButton>
      </Stack>
    </PaginationContainer>
  );
};

export default Pagination;
