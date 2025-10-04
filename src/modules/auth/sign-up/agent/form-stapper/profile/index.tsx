import { Stack } from '@mui/material';

import Button from '../../../../../../components/Button';
import PasswordTextField from '../../../../../../components/HookFormControls/PasswordTextField';
import TextField from '../../../../../../components/HookFormControls/TextField';
import type { UseProfile } from './vm';
import useProfile from './vm';

export interface ProfileProps extends UseProfile {}

const Profile = ({ handleCurrentFormStep }: ProfileProps) => {
  const { formMethods, onSubmit } = useProfile({ handleCurrentFormStep });
  const { control, handleSubmit, formState } = formMethods;
  const { isSubmitting } = formState;
  return (
    <Stack gap={6} height="100%" component="form" onSubmit={handleSubmit(onSubmit)} overflow="hidden">
      <Stack flex={1} overflow="auto" gap={6} pr={4}>
        <Stack direction="row" gap={6}>
          <TextField control={control} name="first_name" label="FIRST NAME" />
          <TextField control={control} name="last_name" label="LAST NAME" />
        </Stack>
        <PasswordTextField control={control} name="password" label="PASSWORD" canSeePassword />
        <PasswordTextField control={control} name="confirmPassword" label="CONFIRM PASSWORD" canSeePassword />
        <TextField control={control} name="phone_number" label="PHONE NUMBER" />
        <TextField control={control} name="title" label="Title" />
      </Stack>
      <Stack direction="row" justifyContent="end" gap={6}>
        <Button type="submit">Next</Button>
      </Stack>
    </Stack>
  );
};
export default Profile;
