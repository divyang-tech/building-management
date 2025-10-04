import type { ReactNode, Ref } from 'react';

import { Stack } from '@mui/material';
import clsx from 'clsx';
import { Upload } from 'lucide-react';

import type { FileDropAreaProps } from '../../Dropzone/FileDropArea';
import FileDropArea from '../../Dropzone/FileDropArea';
import Typography from '../../Typography';
import Card from './Card';
import { DropZoneContainer, HelperText, StyledInputLabel, StyledTypo } from './styles';
import type { UseUploadDropzone } from './vm';
import useUploadDropzone from './vm';

export interface UploadDropZoneProps extends UseUploadDropzone {
  dropZoneProps?: DistributiveOmit<FileDropAreaProps, 'children'>;
  ref?: Ref<HTMLDivElement>;
  label?: string;
  /**
   * displays Asterisk(*) at the end of the label
   * @default false
   */
  required?: boolean;
  error?: boolean;
  helperText?: string;
  className?: string;
  placeholder?: string;
  formErrors?: Record<string, any>[];
  params: Record<string, string>;
  email?: string; // e.g., { doc_type: 'rera_certificate' }
}

const UploadDropZone = ({
  ref,
  label,
  required,
  helperText,
  className,
  error,
  formErrors,
  dropZoneProps,
  placeholder,
  email,
  params,
}: UploadDropZoneProps) => {
  const { appendFiles, files, deleteFile } = useUploadDropzone({});

  return (
    <Stack ref={ref} gap={1} className={clsx(className)}>
      <Stack gap={2}>
        {label && (
          <StyledInputLabel shrink required={required}>
            {label}
          </StyledInputLabel>
        )}
        <Stack gap={3}>
          <FileDropArea onDrop={appendFiles} {...dropZoneProps}>
            <DropZoneContainer alignItems="center" justifyContent="center">
              <Stack direction="row" alignItems="center" gap={2}>
                <Typography variant="h4Regular">Upload</Typography> <Upload size={20} />
              </Stack>
              {placeholder && <StyledTypo variant="textMdRegular">{placeholder}</StyledTypo>}
            </DropZoneContainer>
          </FileDropArea>
          {files.length > 0 && (
            <Stack p={4} gap={2}>
              {files.map((file, index) => {
                return (
                  <Card
                    params={params}
                    key={file.id}
                    id={file.id}
                    file={file.file}
                    onDelete={deleteFile}
                    errors={formErrors?.[index]}
                    email={email}
                  />
                );
              })}
            </Stack>
          )}
        </Stack>
      </Stack>
      {helperText && (
        <HelperText>
          <Typography variant="textSmRegular" color={!error ? 'inherit' : 'error.500'} component="span">
            {helperText}
          </Typography>
        </HelperText>
      )}
    </Stack>
  );
};

export default UploadDropZone;
