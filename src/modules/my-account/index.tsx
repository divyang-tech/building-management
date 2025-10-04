import { useState } from 'react';

import { Stack } from '@mui/material';

import BuildingsIcon from '../../assets/icons/buildings-icon.svg?react';
import CaseMinimalisticIcon from '../../assets/icons/case-minimalistic.svg?react';
import DocumentIcon from '../../assets/icons/document.svg?react';
import LockKeyholeIcon from '../../assets/icons/lock-keyhole.svg?react';
import ProfileIcon from '../../assets/icons/user-circle.svg?react';
import Tabs from '../../components/Tabs';
import Tab from '../../components/Tabs/Tab';
import Typography from '../../components/Typography';
import TabCurrentScreen from './tab-current-screen';
import { TabsValue } from './types';

const MyAccount = () => {
  const [selectedTab, setSelectedTab] = useState<TabsValue>(TabsValue.PROFILE);

  const handleTabChange = (_: React.SyntheticEvent, newValue: TabsValue) => {
    setSelectedTab(newValue);
  };

  const goToTab = (newValue: TabsValue) => {
    setSelectedTab(newValue);
  };

  return (
    <Stack height="100%" px={39} py={10} gap={10} overflow="hidden">
      <Typography variant="h3Regular" color="common.black">
        My Account
      </Typography>
      <Stack alignItems="flex-start" flex={1} gap={6} overflow="hidden">
        <Tabs value={selectedTab} onChange={handleTabChange}>
          <Tab
            label="Profile"
            value={TabsValue.PROFILE}
            icon={<ProfileIcon width={24} height={24} />}
            iconPosition="start"
          />
          <Tab
            label="Professional"
            value={TabsValue.PROFESSIONAL}
            icon={<CaseMinimalisticIcon width={24} height={24} />}
            iconPosition="start"
          />
          <Tab
            label="Business"
            value={TabsValue.BUSINESS}
            icon={<BuildingsIcon width={24} height={24} />}
            iconPosition="start"
          />
          <Tab
            label="Documents"
            value={TabsValue.DOCUMENTS}
            icon={<DocumentIcon width={24} height={24} />}
            iconPosition="start"
          />
          <Tab
            label="Security"
            value={TabsValue.SECURITY}
            icon={<LockKeyholeIcon width={24} height={24} />}
            iconPosition="start"
          />
        </Tabs>
        <Stack flex={1} width="100%" overflow="hidden">
          <TabCurrentScreen currentTab={selectedTab} goToTab={goToTab} />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default MyAccount;
