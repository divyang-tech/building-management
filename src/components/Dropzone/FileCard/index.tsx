import { UploadedStatus } from '../types';
import { UploadCard, UploadProgressCard } from './Cards';

export interface FileCardProps {
  file: File;
  uploadStatus: UploadedStatus;
  handleCancelUpload: () => void;
  timeLeft: string;
  progress: number;
  onDelete: () => void;
}

const FileCard = ({
  file,
  uploadStatus,
  handleCancelUpload,
  progress,
  timeLeft,
  onDelete,
}: FileCardProps) => {
  switch (uploadStatus) {
    case UploadedStatus.PENDING:
      return (
        <UploadProgressCard
          file={file}
          onCancel={handleCancelUpload}
          timeLeft={timeLeft}
          uploadProgress={progress}
        />
      );
    case UploadedStatus.SUCCESS:
      return <UploadCard file={file} label="Uploaded" onDelete={onDelete} />;
    case UploadedStatus.CANCELLED:
      return <UploadCard file={file} label="Cancelled" error onDelete={onDelete} />;
    case UploadedStatus.ERROR:
      return <UploadCard file={file} label="Error" error onDelete={onDelete} />;
    case UploadedStatus.IDEAL:
    default:
      return null;
  }
};

export default FileCard;
