import { Stack } from '@mui/material';
import { MoveLeftIcon, MoveRightIcon } from 'lucide-react';

import Button from '../../../../components/Button';
import UploadDropZone from '../../../../components/FormControls/UploadDropZone';
import Typography from '../../../../components/Typography';
import { TabsValue } from '../../types';
import { NavigationButton } from '../styles';
import { BannerWrapper, Root } from './styles';

export interface DocumentsProps {
  goToTab: (newValue: TabsValue) => void;
}

const Documents = ({ goToTab }: DocumentsProps) => {
  return (
    <Root gap={6}>
      <Stack flex={1} gap={4} overflow="auto" pr={4}>
        <UploadDropZone
          params={{ doc_type: 'registration-certificate' }}
          label="Agent Registration Certificate/License (Upload)"
          placeholder="Upload your RERA registration certificate (for India)"
        />

        <UploadDropZone
          params={{ doc_type: 'rera_certificate' }}
          label="RERA Registration Certificate (Upload)"
          placeholder="Upload your RERA registration certificate (for India)"
        />
        <BannerWrapper>
          <Typography variant="paragraphRegular">Documents Requirement</Typography>
          <Stack component="ul" pl={2} gap={1} ml={2}>
            <Typography variant="paragraphRegular" component="li">
              All documents must be clear and legible{' '}
            </Typography>
            <Typography variant="paragraphRegular" component="li">
              Accepted formats: PDF, JPG, PNG (max 5MB each){' '}
            </Typography>
            <Typography variant="paragraphRegular" component="li">
              Documents will be verified within 2-3 business days{' '}
            </Typography>
            <Typography variant="paragraphRegular" component="li">
              Keep your certificates up to date for continuous verification{' '}
            </Typography>
            <Typography variant="paragraphRegular" component="li">
              RERA certificate required for agents operating in India{' '}
            </Typography>
          </Stack>
        </BannerWrapper>
      </Stack>
      <Stack direction="row" justifyContent="space-between" gap={6}>
        <Stack direction="row" gap={6}>
          <Button
            variant="outlined"
            borderRadiusStyles="round"
            iconOnly
            onClick={() => goToTab(TabsValue.BUSINESS)}
          >
            <MoveLeftIcon size={16} />
          </Button>
          <Button
            variant="outlined"
            borderRadiusStyles="round"
            iconOnly
            onClick={() => goToTab(TabsValue.SECURITY)}
          >
            <MoveRightIcon size={16} />
          </Button>
        </Stack>
        <Stack direction="row" gap={6}></Stack>
      </Stack>
    </Root>
  );
};

export default Documents;
