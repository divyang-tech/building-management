import { Stack } from '@mui/material';

import Button from '../../../../../../components/Button';
import UploadDropZone from '../../../../../../components/FormControls/UploadDropZone';
import TextField from '../../../../../../components/HookFormControls/TextField';
import type { UseDocuments } from './vm';
import useDocuments from './vm';

export interface DocumentsProps extends UseDocuments {}

const Documents = ({ handleCurrentFormStep }: DocumentsProps) => {
  const { formMethods, onSubmit, email } = useDocuments({ handleCurrentFormStep });
  const { control, handleSubmit, formState } = formMethods;
  const { isSubmitting } = formState;
  return (
    <Stack gap={6} height="100%" component="form" onSubmit={handleSubmit(onSubmit)} overflow="hidden">
      <Stack flex={1} overflow="auto" gap={6} pr={4}>
        <UploadDropZone params={{ doc_type: 'agent-photo' }} label="Agent Photo" email={email} />
        <UploadDropZone
          params={{ doc_type: 'registration-certificate' }}
          label="Registration Certificate"
          email={email}
        />
        <UploadDropZone params={{ doc_type: 'rera_certificate' }} label="RERA Certificate" email={email} />
        <TextField control={control} name="rera_registration_number" label="RERA Registration Number" />
        <TextField control={control} name="gst_tax_id" label="GST/ Tax ID" />
      </Stack>
      <Stack direction="row" justifyContent="end" gap={6}>
        <Button onClick={() => handleCurrentFormStep(2)}>Back</Button>
        <Button type="submit">Create Account</Button>
      </Stack>
    </Stack>
  );
};
export default Documents;
