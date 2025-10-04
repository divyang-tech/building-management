import { Stack } from '@mui/material';

import Logo from '../../../../../assets/icons/findle-logo-color.svg?react';
import Button from '../../../../../components/Button';
import TextField from '../../../../../components/HookFormControls/TextField';
import Typography from '../../../../../components/Typography';
import useCheckEmail, { type UseCheckEmail } from './vm';

export interface CheckEmailProps extends UseCheckEmail {}

const CheckEmail = ({ handleCurrentFormStep, handleCurrentScreen }: CheckEmailProps) => {
  const { formMethods, onSubmit } = useCheckEmail({ handleCurrentFormStep, handleCurrentScreen });

  const { control, handleSubmit, formState } = formMethods;
  const { isSubmitting } = formState;

  return (
    <Stack>
      <Stack gap={10}>
        <Stack direction="row" alignItems="center" gap={3}>
          <Logo height={60} width={60} />
          <Typography variant="h2Regular">Findle</Typography>
        </Stack>
        <Typography variant="h2Regular">Welcome to Findle</Typography>
        <Stack component="form" onSubmit={handleSubmit(onSubmit)} gap={6}>
          <Typography variant="h1Regular">Agent Sign Up</Typography>
          <TextField name="email" label="Email" control={control} />
          <Stack alignItems="flex-end">
            <Button type="submit">Next</Button>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default CheckEmail;
