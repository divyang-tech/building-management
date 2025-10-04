import { useState } from 'react';

import CheckEmail from './check-email';
import FormStapper from './form-stapper';
import { CurrentScreen } from './types';

const AgentSignUp = () => {
  const [currentScreen, setCurrentScreen] = useState<CurrentScreen>(CurrentScreen.Email);
  const [currentFormStep, setCurrentFormStep] = useState<number>(0);

  const handleCurrentScreen = (screen: CurrentScreen) => {
    setCurrentScreen(screen);
  };

  const handleCurrentFormStep = (step: number) => {
    setCurrentFormStep(step);
  };

  switch (currentScreen) {
    case CurrentScreen.Email:
      return (
        <CheckEmail handleCurrentScreen={handleCurrentScreen} handleCurrentFormStep={handleCurrentFormStep} />
      );
    case CurrentScreen.Form:
      return <FormStapper currentFormStep={currentFormStep} handleCurrentFormStep={handleCurrentFormStep} />;
    default:
      return null;
  }
};
export default AgentSignUp;
