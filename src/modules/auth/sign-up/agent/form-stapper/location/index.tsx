import { Stack } from '@mui/material';

import Button from '../../../../../../components/Button';
import PasswordTextField from '../../../../../../components/HookFormControls/PasswordTextField';
import TextField from '../../../../../../components/HookFormControls/TextField';
import type { UseLocation } from './vm';
import useLocation from './vm';

export interface LocationProps extends UseLocation {}

const Location = ({ handleCurrentFormStep }: LocationProps) => {
  const { formMethods, onSubmit } = useLocation({ handleCurrentFormStep });
  const { control, handleSubmit, formState } = formMethods;
  const { isSubmitting } = formState;
  return (
    <Stack gap={6} height="100%" component="form" onSubmit={handleSubmit(onSubmit)} overflow="hidden">
      <Stack flex={1} overflow="auto" gap={6} pr={4}>
        <TextField control={control} name="address" label="ADDRESS" />
        <TextField control={control} name="city" label="City" />
        <TextField control={control} name="state" label="State" />
        <TextField control={control} name="country" label="Country" />
        <TextField control={control} name="zip_code" label="Zip Code" />
      </Stack>
      <Stack direction="row" justifyContent="end" gap={6}>
        <Button onClick={() => handleCurrentFormStep(1)}>Back</Button>
        <Button type="submit">Next</Button>
      </Stack>
    </Stack>
  );
};
export default Location;
