import { Box, Stack } from '@mui/material';
import { X } from 'lucide-react';

import FileIcon from '../../../../assets/icons/file.svg?react';
import Button from '../../../Button';
import Typography from '../../../Typography';
import { CardRoot } from './styles';

export interface LinearProgressProps {
  value?: number;
  className?: string;
}

const LinearProgress = ({ value, className }: LinearProgressProps) => {
  return (
    <Box
      sx={{
        width: '100%',
        height: 4,
        borderRadius: 1,
        bgcolor: 'lightBorder.main',
        position: 'relative',
        overflow: 'hidden',
      }}
      className={className}
    >
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          top: 0,
          bgcolor: 'primary.xDark',
          borderRadius: 1,
          height: '100%',
          width: `${value}%`,
          transition: 'width 0.3s ease',
        }}
      />
    </Box>
  );
};

export interface UploadProgressCardProps {
  file: File;
  className?: string;
  onCancel: () => void;
  uploadProgress?: number;
  timeLeft?: string;
}

export function UploadProgressCard({
  uploadProgress,
  file,
  timeLeft,
  onCancel,
  className,
}: UploadProgressCardProps) {
  return (
    <CardRoot direction="row" alignItems="start" className={className} gap={4}>
      <Box p={2}>
        <FileIcon height={24} width={24} />
      </Box>
      <Stack flex={1}>
        <Stack>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" alignItems="center" gap={2}>
              <Typography variant="paragraphBold" noWrap>
                Uploading
              </Typography>
              <Typography variant="paragraphRegular" noWrap>
                {/* {file.name} */}
                Test File Name.pdf
              </Typography>
            </Stack>
            <Button
              variant="text"
              sx={{ p: 0.5, minHeight: 0, borderRadius: 0.5 }}
              onClick={onCancel}
              iconOnly
            >
              <X />
            </Button>
          </Stack>
          <Stack direction="row" alignItems="center" gap={2}>
            <Typography variant="textMdRegular">{`${uploadProgress}%`}</Typography>
            <Typography variant="textMdRegular">{timeLeft}</Typography>
          </Stack>
        </Stack>
        <LinearProgress value={uploadProgress} />
      </Stack>
    </CardRoot>
  );
}

export interface UploadCardProps {
  file: File;
  onDelete?: () => void;
  label: string;
  /** @default false */
  error?: boolean;
  className?: string;
}

export function UploadCard({ file, onDelete, label, error, className }: UploadCardProps) {
  return (
    <CardRoot direction="row" alignItems="start" gap={4} className={className}>
      <Box p={2}>
        <FileIcon width={24} height={24} />
      </Box>
      <Stack flex={1} sx={{ overflow: 'hidden' }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          spacing={0.5}
          sx={{ width: '100%', overflow: 'hidden' }}
        >
          <Stack direction="row" alignItems="center">
            <Typography variant="paragraphRegular" noWrap>
              {/* {file.name} */}
              Test File Name.pdf
            </Typography>
          </Stack>
          <Button variant="text" sx={{ p: 0.5, minHeight: 0, borderRadius: 0.5 }} onClick={onDelete} iconOnly>
            <X />
          </Button>
        </Stack>
        <Typography color={!error ? 'common.black' : 'error.500'} variant="textMdRegular">
          {label}
        </Typography>
      </Stack>
    </CardRoot>
  );
}
