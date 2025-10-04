import { Stack } from '@mui/material';

import S3FileUploadDropZone from '../../../components/FormControls/UploadDropZone';
import TextField from '../../../components/HookFormControls/TextField';
import { NavigatButton } from '../styles';
import useMedia, { type UseMedia } from './vm';

export interface MediaProps extends UseMedia {}

const Media = ({ handleGoTOStep }: MediaProps) => {
  const { formMethods, onSubmit } = useMedia({ handleGoTOStep });
  const { control, handleSubmit, formState } = formMethods;
  const { isSubmitting } = formState;
  return (
    <Stack height="100%" gap={6} component="form" onSubmit={handleSubmit(onSubmit)} overflow="hidden">
      <Stack flex={1} overflow="auto" gap={6} pr={4}>
        <S3FileUploadDropZone
          params={{ doc_type: 'project_images' }}
          label="Project Images"
          placeholder="Upload project images"
        />
        <S3FileUploadDropZone
          params={{ doc_type: 'project_brochure' }}
          label="Project Brochure"
          placeholder="Upload project brochure (PDF)"
        />
        <TextField control={control} name="ongoingOffers" label="Ongoing Offers/Schemes" />
      </Stack>
      <Stack direction="row" justifyContent="end" gap={4}>
        <NavigatButton onClick={() => handleGoTOStep(1)}>Back</NavigatButton>
        <NavigatButton type="submit" isLoading={isSubmitting}>
          Next
        </NavigatButton>
      </Stack>
    </Stack>
  );
};

export default Media;
