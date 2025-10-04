import { useState } from 'react';

import { Stack, Step, StepLabel, Stepper } from '@mui/material';
import { ChevronRightIcon } from 'lucide-react';

import Typography from '../../components/Typography';
import SelectCurrentTab from './select-current-tab';
import { Root } from './styles';

const steps = ['Basic Info', 'Property Details', 'Media', 'Legal'];

const AddProperty = () => {
  const [activeStep, setActiveStep] = useState(0);
  const handleGoTOStep = (index: number) => {
    setActiveStep(index);
  };
  return (
    <Root gap={10} overflow="hidden">
      <Typography variant="h3Regular">Add Property</Typography>
      <Stack width="100%" overflow="hidden">
        <Stepper
          activeStep={activeStep}
          connector={
            <Stack mx="auto">
              <ChevronRightIcon />
            </Stack>
          }
        >
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Stack>
      <Stack flex={1} overflow="hidden">
        <SelectCurrentTab activeStep={activeStep} handleGoTOStep={handleGoTOStep} />
      </Stack>
    </Root>
  );
};

export default AddProperty;
