import { useState } from 'react';

const usePasswordTextFieldVM = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleTogglePasswordVisibilityClick = () => {
    setIsPasswordVisible((prevValue) => !prevValue);
  };

  return { isPasswordVisible, handleTogglePasswordVisibilityClick };
};

export default usePasswordTextFieldVM;
