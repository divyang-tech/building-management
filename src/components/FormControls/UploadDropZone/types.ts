import { UploadedStatus } from '../../Dropzone/types';

export interface ExtendedFile {
  file: File;
  id: string;
}

export interface FileMetaData {
  fileName: string;
  fileSize: number;
  uploadStatus: UploadedStatus;
}
