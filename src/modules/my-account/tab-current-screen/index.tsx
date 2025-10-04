import { TabsValue } from '../types';
import Business from './business';
import Documents from './document';
import Professional from './professional';
import Profile from './profile';
import Security from './security';

export interface TabCurrentScreenProps {
  currentTab: TabsValue;
  goToTab: (newValue: TabsValue) => void;
}

const TabCurrentScreen = ({ currentTab, goToTab }: TabCurrentScreenProps) => {
  switch (currentTab) {
    case TabsValue.PROFILE:
      return <Profile goToTab={goToTab} />;
    case TabsValue.PROFESSIONAL:
      return <Professional goToTab={goToTab} />;
    case TabsValue.BUSINESS:
      return <Business goToTab={goToTab} />;
    case TabsValue.DOCUMENTS:
      return <Documents goToTab={goToTab} />;
    case TabsValue.SECURITY:
      return <Security goToTab={goToTab} />;
    default:
      return null;
  }
};

export default TabCurrentScreen;
