import { Stack, Step, StepLabel, Stepper } from '@mui/material';
import { ChevronRightIcon } from 'lucide-react';

import Typography from '../../../../../components/Typography';
import SelectCurrentStep from './select-current-step';

export interface FormStapperProps {
  currentFormStep: number;
  handleCurrentFormStep: (step: number) => void;
}

const steps = ['Profile', 'Work', 'Location', 'Documents'];

const FormStapper = ({ currentFormStep, handleCurrentFormStep }: FormStapperProps) => {
  return (
    <Stack height="100%" width="100%" overflow="hidden" gap={10}>
      <Stack width="100%" overflow="hidden">
        <Stepper
          activeStep={currentFormStep}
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
      <Stack flex={1} overflow="hidden" gap={6}>
        <Typography variant="h1Regular">Agent Sign Up</Typography>
        <Stack flex={1} overflow="hidden">
          <SelectCurrentStep
            currentFormStep={currentFormStep}
            handleCurrentFormStep={handleCurrentFormStep}
          />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default FormStapper;
