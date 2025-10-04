// src/modules/manage-listings/components/PropertyFilters/index.tsx
import { useState } from 'react';

import {
  Box,
  Collapse,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
} from '@mui/material';
import { FilterIcon, SearchIcon, XIcon } from 'lucide-react';

import Button from '../../../../components/Button';
import Typography from '../../../../components/Typography';
import {
  FilterCollapse,
  FilterContainer,
  FilterRow,
  SearchContainer,
  TabsContainer,
} from './styles';

interface PropertyFiltersProps {
  showFilters: boolean;
  onToggleFilters: () => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const PropertyFilters = ({
  showFilters,
  onToggleFilters,
  activeTab,
  onTabChange,
}: PropertyFiltersProps) => {
  const [searchValue, setSearchValue] = useState('');
  const [category, setCategory] = useState('Commercial');
  const [priceRange, setPriceRange] = useState('Price Range');
  const [area, setArea] = useState('Commercial');
  const [stage, setStage] = useState('Pre-launch');

  const tabs = [
    'Active Properties',
    'Inactive Properties',
    'Rejected Properties',
  ];

  const selectStyles = {
    borderRadius: '16px',
    '&.MuiSelect-select': {},
    '& .MuiOutlinedInput-root': {
      borderRadius: '16px',
      backgroundColor: 'transparent',
      '& fieldset': {
        borderColor: '#E0E0E0',
      },
      '&:hover fieldset': {
        borderColor: '#BDBDBD',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#4F46E5',
      },
    },
    '& .MuiInputBase-input': {
      padding: '10px 14px', // 10px padding
      borderRadius: '16px',
    },
  };

  return (
    <FilterContainer>
      {/* Tabs */}
      <TabsContainer>
        <Tabs
          value={activeTab}
          onChange={(_, newValue) => onTabChange(newValue)}
          sx={{
            '& .MuiTab-root': {
              textTransform: 'none',
              fontSize: '14px',
              fontWeight: 500,
              color: '#64748b',
              '&.Mui-selected': {
                // backgroundColor: '#4F46E5',
                background: (theme) =>
                  `linear-gradient(to right, ${theme.palette.primary[800]}, ${theme.palette.primary[700]})`,
                color: 'white',
                borderRadius: '24px',
              },
            },
            '& .MuiTabs-indicator': {
              display: 'none',
            },
          }}
        >
          {tabs.map((tab) => (
            <Tab key={tab} label={tab} value={tab} />
          ))}
        </Tabs>
      </TabsContainer>

      {/* Search and Filter Toggle */}
      <SearchContainer>
        <TextField
          placeholder="Search Location..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon size={20} />
              </InputAdornment>
            ),
            endAdornment: searchValue && (
              <InputAdornment position="end">
                <IconButton size="small" onClick={() => setSearchValue('')}>
                  <XIcon size={16} />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
              backgroundColor: '#f8fafc',
            },
          }}
        />

        <Button
          variant="outlined"
          startIcon={<FilterIcon size={16} />}
          onClick={onToggleFilters}
          sx={{
            padding: '15px',
            textTransform: 'none',
            borderColor: '#e2e8f0',
            color: '#64748b',
            '&:hover': {
              borderColor: '#cbd5e1',
              backgroundColor: '#f8fafc',
            },
          }}
        >
          {showFilters ? 'Close' : 'Filter'}
        </Button>
      </SearchContainer>

      {/* Collapsible Filters */}
      <FilterCollapse in={showFilters}>
        <FilterRow>
          <FormControl size="small" fullWidth sx={{ borderRadius: '16px' }}>
            <Typography
              variant="body1"
              sx={{
                color: '#000',
                fontSize: '14px',
                fontWeight: '400',
                marginBottom: '10px',
              }}
            >
              Category
            </Typography>
            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              sx={selectStyles}
            >
              <MenuItem value="Commercial">Commercial</MenuItem>
              <MenuItem value="Residential">Residential</MenuItem>
              <MenuItem value="Industrial">Industrial</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" fullWidth>
            <Typography
              variant="body1"
              sx={{
                color: '#000',
                fontSize: '14px',
                fontWeight: '400',
                marginBottom: '10px',
              }}
            >
              Pricing
            </Typography>
            {/* <InputLabel>Pricing</InputLabel> */}
            <Select
              value={priceRange}
              // label="Pricing"
              onChange={(e) => setPriceRange(e.target.value)}
              sx={selectStyles}
            >
              <MenuItem value="Price Range">Price Range</MenuItem>
              <MenuItem value="0-50L">0-50L</MenuItem>
              <MenuItem value="50L-1Cr">50L-1Cr</MenuItem>
              <MenuItem value="1Cr+">1Cr+</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" fullWidth>
            {/* <InputLabel>Area</InputLabel> */}
            <Typography
              variant="body1"
              sx={{
                color: '#000',
                fontSize: '14px',
                fontWeight: '400',
                marginBottom: '10px',
              }}
            >
              Area
            </Typography>
            <Select
              value={area}
              // label="Area"
              onChange={(e) => setArea(e.target.value)}
              sx={selectStyles}
            >
              <MenuItem value="Commercial">Commercial</MenuItem>
              <MenuItem value="Residential">Residential</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" fullWidth>
            {/* <InputLabel>Stage</InputLabel> */}
            <Typography
              variant="body1"
              sx={{
                color: '#000',
                fontSize: '14px',
                fontWeight: '400',
                marginBottom: '10px',
              }}
            >
              Stage
            </Typography>
            <Select
              value={stage}
              // label="Stage"
              onChange={(e) => setStage(e.target.value)}
              sx={selectStyles}
            >
              <MenuItem value="Pre-launch">Pre-launch</MenuItem>
              <MenuItem value="Under Construction">Under Construction</MenuItem>
              <MenuItem value="Ready to Move">Ready to Move</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="contained"
            sx={{
              textTransform: 'none',
              backgroundColor: '#4F46E5',
              borderRadius: 1, // 8px border radius
              padding: '10px 20px', // 10px padding
              whiteSpace: 'nowrap',
              '&:hover': {
                backgroundColor: '#4338ca',
              },
            }}
          >
            Apply
          </Button>
        </FilterRow>
      </FilterCollapse>
    </FilterContainer>
  );
};

export default PropertyFilters;
