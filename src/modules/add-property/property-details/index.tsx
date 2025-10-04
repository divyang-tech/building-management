import { Divider, Stack } from '@mui/material';

import TextField from '../../../components/HookFormControls/TextField';
import Typography from '../../../components/Typography';
import { NavigatButton } from '../styles';
import usePropertyDetails, { type UsePropertyDetails } from './vm';

export interface PropertyDetailsProps extends UsePropertyDetails {}

const PropertyDetails = ({ handleGoTOStep }: PropertyDetailsProps) => {
  const { formMethods, onSubmit } = usePropertyDetails({ handleGoTOStep });
  const { control, handleSubmit, formState } = formMethods;
  const { isSubmitting } = formState;
  return (
    <Stack height="100%" gap={6} component="form" onSubmit={handleSubmit(onSubmit)} overflow="hidden">
      <Stack flex={1} overflow="auto" gap={6} pr={4} divider={<Divider />}>
        <Stack gap={4}>
          <Stack direction="row" alignItems="center" gap={4}>
            <Stack flex={1}>
              <TextField label="Number of Units *" control={control} name="numberOfUnits" />
            </Stack>
            <Stack flex={1}>
              <TextField label="Number of Towers" control={control} name="numberOfTowers" />
            </Stack>
            <Stack flex={1}>
              <TextField label="Number of Floors" control={control} name="numberOfFloors" />
            </Stack>
          </Stack>
          <Stack direction="row" alignItems="center" gap={4}>
            <Stack flex={1}>
              <TextField label="Starting Price (₹) *" control={control} name="startingPrice" />
            </Stack>
            <Stack flex={1}>
              <TextField label="Price per Sq.Ft (₹)" control={control} name="pricePerSqFt" />
            </Stack>
            <Stack flex={1}>
              <TextField label="Booking Amount (₹)" control={control} name="bookingAmount" />
            </Stack>
          </Stack>
        </Stack>
        <Stack gap={4}>
          <Typography>Area Details</Typography>
          <Stack gap={4}>
            <Stack direction="row" alignItems="center" gap={4}>
              <Stack flex={1}>
                <TextField label="Carpet Area" control={control} name="carpetArea" />
              </Stack>
              <Stack flex={1}>
                <TextField label="Built-up Area" control={control} name="builtUpArea" />
              </Stack>
              <Stack flex={1}>
                <TextField label="Plot Size" control={control} name="plotSize" />
              </Stack>
            </Stack>
            <TextField label="Configurations Available" control={control} name="configurations" />
          </Stack>
        </Stack>
        <Stack gap={4}>
          <Typography>Location</Typography>
          <Stack gap={4}>
            <TextField label="Nearby Landmarks" control={control} name="nearbyLandmarks" />
            <TextField label="Connectivity" control={control} name="connectivity" />
          </Stack>
        </Stack>
        <Stack gap={4}>
          <Typography>Payment Plan</Typography>
          <Stack gap={4}>
            <TextField label="Available Payment Plans" control={control} name="paymentPlans" />
            <TextField label="Possession Timeline" control={control} name="possessionTimeline" />
          </Stack>
        </Stack>
      </Stack>
      <Stack direction="row" justifyContent="end" gap={4}>
        <NavigatButton onClick={() => handleGoTOStep(0)}>Back</NavigatButton>
        <NavigatButton type="submit" isLoading={isSubmitting}>
          Next
        </NavigatButton>
      </Stack>
    </Stack>
  );
};

export default PropertyDetails;
