import { Stack } from '@mui/material';

import UploadDropZone from '../../../components/FormControls/UploadDropZone';
import { NavigatButton } from '../styles';
import useLegal, { type UseLegal } from './vm';

export interface LegalProps extends UseLegal {}

const Legal = ({ handleGoTOStep }: LegalProps) => {
  const {} = useLegal({ handleGoTOStep });

  return (
    <Stack height="100%" gap={6} overflow="hidden">
      <Stack flex={1} overflow="auto" gap={6} pr={4}>
        <UploadDropZone
          params={{ doc_type: 'project-approval-letters' }}
          label="Project Approval Letters"
          placeholder="Upload approval letters"
        />
        <UploadDropZone
          params={{ doc_type: 'ownership-proof' }}
          label="Title Deed/Ownership Proof"
          placeholder="Upload title deed"
        />
        <UploadDropZone
          params={{ doc_type: 'noc' }}
          label="NOC/Environmental Clearance"
          placeholder="Upload NOC (optional)"
        />
      </Stack>
      <Stack direction="row" justifyContent="end" gap={4}>
        <NavigatButton onClick={() => handleGoTOStep(2)}>Back</NavigatButton>
        <NavigatButton>Next</NavigatButton>
      </Stack>
    </Stack>
  );
};

export default Legal;
