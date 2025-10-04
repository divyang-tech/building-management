import { useCallback, useRef, useState } from 'react';

import { v7 as uuid } from 'uuid';

import type { ExtendedFile, FileMetaData } from './types';

export interface UseUploadDropzone {}

const useUploadDropzone = ({}: UseUploadDropzone) => {
  const [files, setFiles] = useState<ExtendedFile[]>([]);

  const appendFiles = (acceptedFiles: File[]) => {
    setFiles((prevFiles) => {
      const notDuplicatedNewFiles: ExtendedFile[] = acceptedFiles
        .filter((file) => {
          const isDuplicate = prevFiles.some(
            (prevFile) => prevFile.file.name === file.name && prevFile.file.size === file.size
          );
          return !isDuplicate;
        })
        .map((file) => ({
          id: `webtoai-${uuid()}`,
          file,
        }));
      return [...prevFiles, ...notDuplicatedNewFiles];
    });
  };

  const filesMetaDataRef = useRef(new Map<string, FileMetaData>());

  const deleteFile = (fileId: string) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file.id !== fileId));
    filesMetaDataRef.current.delete(fileId);
  };

  return { files, appendFiles, deleteFile };
};

export default useUploadDropzone;
