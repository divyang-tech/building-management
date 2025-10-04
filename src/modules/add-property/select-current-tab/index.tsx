import BasicInfo from '../basic-info';
import Legal from '../legal';
import Media from '../media';
import PropertyDetails from '../property-details';

export interface SelectCurrentTabProps {
  activeStep: number;
  handleGoTOStep: (index: number) => void;
}

const SelectCurrentTab = ({ activeStep, handleGoTOStep }: SelectCurrentTabProps) => {
  switch (activeStep) {
    case 0:
      return <BasicInfo handleGoTOStep={handleGoTOStep} />;
    case 1:
      return <PropertyDetails handleGoTOStep={handleGoTOStep} />;
    case 2:
      return <Media handleGoTOStep={handleGoTOStep} />;
    case 3:
      return <Legal handleGoTOStep={handleGoTOStep} />;
    default:
      return null;
  }
};

export default SelectCurrentTab;
