import { useEffect, useRef } from 'react';

import { Stack } from '@mui/material';

import FileCard from '../../../Dropzone/FileCard';
import useS3FileUpload from '../../../Dropzone/useUpload';
import Typography from '../../../Typography';
import type { FileMetaData } from '../types';

export interface CardProps {
  id: string;
  file: File;
  onDelete: (fil: string) => void;
  errors?: Partial<Record<keyof FileMetaData, { message: string }>>;
  params: Record<string, string>; // e.g., { doc_type: 'rera_certificate' }
  email?: string;
}

const Card = ({ onDelete, file, errors, id, params, email }: CardProps) => {
  const {
    progress,
    timeLeft,
    uploadStatus,
    handleCancelUpload,
    errorMessage,
    handleDelete: _handleDelete,
    downloadUrl,
  } = useS3FileUpload({
    file,
    params,
    email,
  });

  const handleDelete = () => {
    _handleDelete();
    onDelete(id);
  };

  return (
    <Stack>
      <FileCard
        file={file}
        progress={progress}
        timeLeft={timeLeft}
        uploadStatus={uploadStatus}
        handleCancelUpload={handleCancelUpload}
        onDelete={handleDelete}
      />
      {errorMessage ? (
        <Typography>{errorMessage}</Typography>
      ) : (
        errors && (
          <Stack>
            {Object.values(errors).map((error, i) => (
              <Typography key={i}>{error.message}</Typography>
            ))}
          </Stack>
        )
      )}
    </Stack>
  );
};

export default Card;
