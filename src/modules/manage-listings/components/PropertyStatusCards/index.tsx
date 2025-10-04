// src/modules/manage-listings/components/PropertyStatusCards/index.tsx
import { Box, Stack } from '@mui/material';

import Typography from '../../../../components/Typography';
import {
  CardsContainer,
  ProgressRing,
  ProgressValue,
  StatusCard,
} from './styles';

const PropertyStatusCards = () => {
  const statusData = [
    {
      label: 'Listing Quota',
      value: '23%',
      count: '20/100',
      color: '#FF9500', // orange
      strokeDasharray: '23 77',
    },
    {
      label: 'Booked Quota',
      value: '54%',
      count: '30/100',
      color: '#1AB942', // green
      strokeDasharray: '54 46',
    },
    {
      label: 'Unit Sold',
      value: '46%',
      count: '25/100',
      color: '#4F46E5', // blue
      strokeDasharray: '46 54',
    },
  ];

  return (
    <Box sx={{ border: '1px solid #0000001A', borderRadius: '20px' }} p={5}>
      <Typography
        variant="paragraphRegular"
        // bgcolor="text.primary"
        sx={{ mb: 3 }}
      >
        Property Status
      </Typography>
      <CardsContainer>
        {statusData.map((item, index) => (
          <StatusCard key={index}>
            <Stack direction="row" alignItems="center" gap={3}>
              <Box position="relative">
                <svg width="60" height="60" viewBox="0 0 60 60">
                  <circle
                    cx="30"
                    cy="30"
                    r="25"
                    fill="none"
                    stroke="#f1f5f9"
                    strokeWidth="6"
                  />
                  <circle
                    cx="30"
                    cy="30"
                    r="25"
                    fill="none"
                    stroke={item.color}
                    strokeWidth="6"
                    strokeDasharray={`${(parseInt(item.value) * 157) / 100} ${157 - (parseInt(item.value) * 157) / 100}`}
                    strokeDashoffset="39.25"
                    transform="rotate(-90 30 30)"
                    strokeLinecap="round"
                  />
                </svg>
                <ProgressValue>{item.value}</ProgressValue>
              </Box>
              <Stack>
                <Typography variant="subtitle1" color="common.black">
                  {item.label}
                </Typography>
                <Typography variant="textSmRegular">{item.count}</Typography>
              </Stack>
            </Stack>
          </StatusCard>
        ))}
      </CardsContainer>
    </Box>
  );
};

export default PropertyStatusCards;
