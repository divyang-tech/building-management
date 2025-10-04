import Documents from '../documents';
import Location from '../location';
import Profile from '../profile';
import Work from '../work';

export interface SelectCurrentStepProps {
  currentFormStep: number;
  handleCurrentFormStep: (step: number) => void;
}

const SelectCurrentStep = ({ currentFormStep, handleCurrentFormStep }: SelectCurrentStepProps) => {
  switch (currentFormStep) {
    case 0:
      return <Profile handleCurrentFormStep={handleCurrentFormStep} />;
    case 1:
      return <Work handleCurrentFormStep={handleCurrentFormStep} />;
    case 2:
      return <Location handleCurrentFormStep={handleCurrentFormStep} />;
    case 3:
      return <Documents handleCurrentFormStep={handleCurrentFormStep} />;
    default:
      return null;
  }
};
export default SelectCurrentStep;
