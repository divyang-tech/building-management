import { Stack } from '@mui/material';

import Button from '../../../../../../components/Button';
import PasswordTextField from '../../../../../../components/HookFormControls/PasswordTextField';
import TextField from '../../../../../../components/HookFormControls/TextField';
import type { UseWork } from './vm';
import useWork from './vm';

export interface WorkProps extends UseWork {}

const Work = ({ handleCurrentFormStep }: WorkProps) => {
  const { formMethods, onSubmit } = useWork({ handleCurrentFormStep });
  const { control, handleSubmit, formState } = formMethods;
  const { isSubmitting } = formState;
  return (
    <Stack gap={6} height="100%" component="form" onSubmit={handleSubmit(onSubmit)} overflow="hidden">
      <Stack flex={1} overflow="auto" gap={6} pr={4}>
        <TextField control={control} name="registered_business_name" label="Registered Business Name" />
        <TextField control={control} name="years_of_experience" label="YearS of Experience" />
        <TextField control={control} name="website_url" label="Website URL" />
        <TextField control={control} name="corporate_address" label="Corporate Address" />
      </Stack>
      <Stack direction="row" justifyContent="end" gap={6}>
        <Button onClick={() => handleCurrentFormStep(0)}>Back</Button>
        <Button type="submit">Next</Button>
      </Stack>
    </Stack>
  );
};
export default Work;
