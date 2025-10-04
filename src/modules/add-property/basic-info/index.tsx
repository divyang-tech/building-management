import { Stack } from '@mui/material';

import Dropdown from '../../../components/HookFormControls/Dropdown';
import TextField from '../../../components/HookFormControls/TextField';
import { NavigatButton } from '../styles';
import useBasicInfo, { type UseBasicInfo } from './vm';

export interface BasicInfoProps extends UseBasicInfo {}

const BasicInfo = ({ handleGoTOStep }: BasicInfoProps) => {
  const { formMethods, onSubmit } = useBasicInfo({ handleGoTOStep });
  const { control, handleSubmit, formState } = formMethods;
  const { isSubmitting } = formState;
  return (
    <Stack height="100%" gap={6} component="form" onSubmit={handleSubmit(onSubmit)} overflow="hidden">
      <Stack flex={1} overflow="auto" gap={6} pr={4}>
        <Stack direction="row" alignItems="center" gap={4}>
          <Stack flex={1}>
            <TextField label="Project Name" control={control} name="projectName" />
          </Stack>
          <Stack flex={1}>
            <TextField label="Developer" control={control} name="developer" />
          </Stack>
        </Stack>
        <Stack direction="row" alignItems="center" gap={4}>
          <Stack flex={1}>
            <TextField label="CitY" control={control} name="city" />
          </Stack>
          <Stack flex={1}>
            <TextField label="AREA" control={control} name="area" />
          </Stack>
        </Stack>
        <Stack direction="row" alignItems="center" gap={4}>
          <Stack flex={1}>
            <TextField label="PIN/POSTAL CODE" control={control} name="pinCode" />
          </Stack>
          <Stack flex={1}>
            <Dropdown label="PROJECT TYPE" control={control} name="projectName" options={[]} />
          </Stack>
        </Stack>
        <Stack direction="row" alignItems="center" gap={4}>
          <Stack flex={1}>
            <Dropdown label="STAGE" control={control} name="stage" options={[]} />
          </Stack>
          <Stack flex={1}>
            <TextField label="RERA REGISTRATION NUMBER" control={control} name="reraNumber" />
          </Stack>
        </Stack>
        <TextField label="PROPERTY TYPE" control={control} name="propertyType" />
      </Stack>
      <Stack direction="row" justifyContent="end">
        <NavigatButton type="submit" isLoading={isSubmitting}>
          Next
        </NavigatButton>
      </Stack>
    </Stack>
  );
};

export default BasicInfo;
