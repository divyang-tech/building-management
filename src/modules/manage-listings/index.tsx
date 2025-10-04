// src/modules/manage-listings/index.tsx
import { useState } from 'react';

import { Box, Stack } from '@mui/material';

import Typography from '../../components/Typography';
import Pagination from './components/Pagination';
import PropertyFilters from './components/PropertyFilters';
import PropertyStatusCards from './components/PropertyStatusCards';
import PropertyTable from './components/PropertyTable';
import { ContentWrapper, Root } from './styles';

const ManageListings = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState('Active Properties');

  const handleToggleFilters = () => {
    setShowFilters(!showFilters);
  };

  return (
    <Root>
      <ContentWrapper>
        <Stack gap={6}>
          {/* Header */}
          <Typography variant="h3Regular" color="common.black">
            Listings
          </Typography>

          {/* Property Status Cards */}
          <PropertyStatusCards />

          {/* All Properties List Section */}
          <Stack
            gap={4}
            sx={{ border: '1px solid #0000001A', borderRadius: '20px' }}
            p={5}
          >
            <Typography variant="h5Regular" color="common.black">
              All Properties List
            </Typography>

            {/* Filters */}
            <PropertyFilters
              showFilters={showFilters}
              onToggleFilters={handleToggleFilters}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />

            {/* Property Table */}
            <PropertyTable activeTab={activeTab} />

            {/* Pagination */}
            <Pagination />
          </Stack>
        </Stack>
      </ContentWrapper>
    </Root>
  );
};

export default ManageListings;
