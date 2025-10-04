import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import axios from 'axios';

import urls from '../../db/urls';
import { formatTimeLeft } from './helpers';
import { UploadedStatus } from './types';

const UPLOAD_API_URL = urls.uploadFileUrl;
const DELETE_API_URL = urls.deleteFileUrl;

export interface UseS3FileUpload {
  file: File;
  params: Record<string, string>; // e.g., { doc_type: 'rera_certificate' }
  email?: string;
}

const useS3FileUpload = ({ file, params, email }: UseS3FileUpload) => {
  const startTime = useRef(Date.now());
  const controller = useRef(new AbortController());

  const [uploadProgressData, setUploadProgressData] = useState<{ loaded: number; total: number }>({
    loaded: 0,
    total: 0,
  });
  const [uploadStatus, setUploadStatus] = useState<UploadedStatus>(UploadedStatus.IDEAL);
  const [downloadUrl, setDownloadUrl] = useState<string>();
  const [errorMessage, setErrorMessage] = useState('');

  const uploadProgress = useMemo(() => {
    if (!uploadProgressData.loaded || !uploadProgressData.total) return 0;
    return Math.ceil((uploadProgressData.loaded / uploadProgressData.total) * 100);
  }, [uploadProgressData.loaded, uploadProgressData.total]);

  const timeLeft = useMemo(() => {
    if (!uploadProgressData.loaded || !uploadProgressData.total) return '0 sec';
    return formatTimeLeft(uploadProgressData.loaded, uploadProgressData.total, startTime.current);
  }, [uploadProgressData.loaded, uploadProgressData.total]);

  // Helper to build query string from params
  const buildQuery = (params: Record<string, string>) =>
    Object.entries(params)
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join('&');

  const handleUpload = useCallback(async () => {
    setUploadStatus(UploadedStatus.PENDING);
    setErrorMessage('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      if (email) {
        formData.append('email', email);
      }

      const urlWithParams = `${UPLOAD_API_URL}?${buildQuery(params)}`;

      const { data } = await axios.post(urlWithParams, formData, {
        signal: controller.current.signal,
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (event) => {
          if (!event.lengthComputable || !event.total) return;
          setUploadProgressData({ total: event.total, loaded: event.loaded });
        },
      });

      setUploadStatus(UploadedStatus.SUCCESS);
      setDownloadUrl(data?.downloadUrl || '');
    } catch (error: any) {
      if (axios.isCancel(error)) {
        setUploadStatus(UploadedStatus.CANCELLED);
      } else {
        const message =
          error?.response?.data?.errors?.[0]?.message || error?.message || 'Something went wrong';
        setUploadStatus(UploadedStatus.ERROR);
        setErrorMessage(message);
      }
    }
  }, [file, params]);

  const handleDelete = useCallback(async () => {
    setUploadStatus(UploadedStatus.PENDING);
    setErrorMessage('');
    try {
      const formData = new FormData();
      formData.append('file', file);

      const urlWithParams = `${DELETE_API_URL}?${buildQuery(params)}`;

      await axios.post(urlWithParams, formData, {
        signal: controller.current.signal,
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setUploadStatus(UploadedStatus.IDEAL);
      setDownloadUrl(undefined);
    } catch (error: any) {
      setUploadStatus(UploadedStatus.ERROR);
      setErrorMessage(error?.response?.data?.errors?.[0]?.message || error?.message || 'Delete failed');
    }
  }, [file, params]);

  const handleCancelUpload = () => {
    controller.current.abort();
  };

  useEffect(() => {
    const currentController = controller.current;
    handleUpload();

    return () => {
      currentController.abort();
      setUploadStatus(UploadedStatus.CANCELLED);
    };
  }, [handleUpload]);

  return {
    progress: uploadProgress,
    downloadUrl,
    uploadStatus,
    timeLeft,
    errorMessage,
    handleCancelUpload,
    handleDelete,
  };
};

export default useS3FileUpload;
