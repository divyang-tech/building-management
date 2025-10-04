import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  Chip as MuiChip,
  FormControl,
  MenuItem,
  OutlinedInput,
  Select,
  Stack,
} from '@mui/material';
import {
  Building2Icon,
  CircleCheckBigIcon,
  MoveLeftIcon,
  MoveRightIcon,
  StarIcon,
} from 'lucide-react';
import { z } from 'zod';

import MedalIcon from '../../../../assets/icons/medal.svg?react';
import Button from '../../../../components/Button';
import Typography from '../../../../components/Typography';
import { TabsValue } from '../../types';
import Card from '../card';
import EditableCard from '../editable-card';
import { CardRoot, NavigationButton, Title } from '../styles';
import {
  Badge,
  Chip,
  IconWrapper,
  PerformanceCard,
  professionalClasses,
  Root,
} from './styles';

// Zod validation schema
const professionalSchema = z.object({
  aboutMe: z.string().min(10, 'About me must be at least 10 characters'),
  yearsOfExperience: z.string().min(1, 'Years of experience is required'),
  websiteUrl: z
    .string()
    .url('Please enter a valid URL')
    .optional()
    .or(z.literal('')),
  expertise: z
    .array(z.string())
    .min(1, 'At least one expertise area is required'),
  primaryServiceArea: z.string().min(1, 'Primary service area is required'),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  fullAddress: z.string().optional(),
  zipCode: z.string().optional(),
});

type ProfessionalFormData = z.infer<typeof professionalSchema>;

// Available expertise options
const expertiseOptions = [
  'Luxury Properties',
  'Investment Properties',
  'Commercial Real Estate',
  'Residential Properties',
  'Industrial Properties',
  'Retail Properties',
  'Land Development',
  'Property Management',
];

export interface ProfessionalProps {
  goToTab: (newValue: TabsValue) => void;
}

const Professional = ({ goToTab }: ProfessionalProps) => {
  const [isEditing, setIsEditing] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfessionalFormData>({
    resolver: zodResolver(professionalSchema),
    defaultValues: {
      aboutMe: 'Rajesh Kumar',
      yearsOfExperience: '8 Years',
      websiteUrl: '3891 Ranchview Dr. Richardson, California 62639',
      expertise: [
        'Luxury Properties',
        'Investment Properties',
        'Commercial Real Estate',
      ],
      primaryServiceArea: 'Banglore India',
      city: '',
      state: '',
      country: '',
      fullAddress: '',
      zipCode: '',
    },
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    reset();
    setIsEditing(false);
  };

  const handleSave = (data: ProfessionalFormData) => {
    console.log('Saving professional data:', data);
    setIsEditing(false);
  };

  return (
    <Root gap={6}>
      <Stack flex={1} gap={4} overflow="auto" pr={4}>
        <form onSubmit={handleSubmit(handleSave)}>
          <Stack gap={4}>
            <EditableCard
              title="About Me (Detailed Paragraph)"
              fieldName="aboutMe"
              control={control}
              error={errors.aboutMe}
              isEditing={isEditing}
              className={professionalClasses.card}
            />

            <Stack direction="row" gap={6}>
              <EditableCard
                title="Year of Experience"
                fieldName="yearsOfExperience"
                control={control}
                error={errors.yearsOfExperience}
                isEditing={isEditing}
                className={professionalClasses.card}
              />
              <EditableCard
                title="Website URL"
                fieldName="websiteUrl"
                control={control}
                error={errors.websiteUrl}
                isEditing={isEditing}
                type="url"
                className={professionalClasses.card}
              />
            </Stack>

            <CardRoot className={professionalClasses.card}>
              <Title>Expertise and specialization</Title>
              <Controller
                name="expertise"
                control={control}
                render={({ field }) =>
                  isEditing ? (
                    <FormControl fullWidth error={!!errors.expertise}>
                      <Select
                        multiple
                        value={field.value}
                        onChange={field.onChange}
                        input={<OutlinedInput />}
                        displayEmpty
                        renderValue={(selected) => (
                          <Box
                            sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}
                          >
                            {selected.length === 0 ? (
                              <Typography
                                variant="textMdRegular"
                                sx={{ color: 'rgba(0, 0, 0, 0.6)' }}
                              >
                                Select expertise areas...
                              </Typography>
                            ) : (
                              selected.map((value) => (
                                <MuiChip
                                  key={value}
                                  label={value}
                                  size="small"
                                  sx={{
                                    backgroundColor: '#F6F6F6',
                                    borderRadius: '100px',
                                    height: '32px',
                                    '& .MuiChip-label': {
                                      fontSize: '14px',
                                      fontWeight: 400,
                                      padding: '0 12px',
                                    },
                                    '&:hover': {
                                      backgroundColor: '#EEEEEE',
                                    },
                                  }}
                                />
                              ))
                            )}
                          </Box>
                        )}
                        MenuProps={{
                          PaperProps: {
                            sx: {
                              borderRadius: 2,
                              boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
                              mt: 1,
                              '& .MuiMenuItem-root': {
                                padding: '12px 16px',
                                fontSize: '14px',
                                '&:hover': {
                                  backgroundColor: '#F8F9FA',
                                },
                                '&.Mui-selected': {
                                  backgroundColor: '#E3F2FD',
                                  '&:hover': {
                                    backgroundColor: '#BBDEFB',
                                  },
                                },
                              },
                            },
                          },
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            border: 'none',
                            backgroundColor: 'transparent',
                            padding: 0,
                            minHeight: 'auto',
                            '& fieldset': {
                              display: 'none',
                            },
                            '&:hover fieldset': {
                              display: 'none',
                            },
                            '&.Mui-focused fieldset': {
                              display: 'none',
                            },
                          },
                          '& .MuiSelect-select': {
                            padding: '0 !important',
                            minHeight: 'auto !important',
                            display: 'flex',
                            alignItems: 'center',
                          },
                          '& .MuiSelect-icon': {
                            right: 0,
                            color: '#666',
                            '&.MuiSelect-iconOpen': {
                              transform: 'rotate(180deg)',
                            },
                          },
                        }}
                      >
                        {expertiseOptions.map((option) => (
                          <MenuItem
                            key={option}
                            value={option}
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 1,
                            }}
                          >
                            <Box
                              sx={{
                                width: 16,
                                height: 16,
                                borderRadius: '2px',
                                border: '2px solid #ccc',
                                backgroundColor: field.value.includes(option)
                                  ? '#1976d2'
                                  : 'transparent',
                                borderColor: field.value.includes(option)
                                  ? '#1976d2'
                                  : '#ccc',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mr: 1,
                              }}
                            >
                              {field.value.includes(option) && (
                                <Box
                                  sx={{
                                    width: 8,
                                    height: 8,
                                    backgroundColor: 'white',
                                    borderRadius: '1px',
                                  }}
                                />
                              )}
                            </Box>
                            {option}
                          </MenuItem>
                        ))}
                      </Select>
                      {errors.expertise && (
                        <Typography
                          variant="textSmRegular"
                          bgcolor="error.main"
                          sx={{ mt: 1, fontSize: '12px' }}
                        >
                          {errors.expertise.message}
                        </Typography>
                      )}
                    </FormControl>
                  ) : (
                    <Stack direction="row" gap={1} flexWrap="wrap">
                      {field.value.map((item) => (
                        <Chip key={item}>
                          <Typography
                            variant="textMdRegular"
                            color="common.black"
                          >
                            {item}
                          </Typography>
                        </Chip>
                      ))}
                    </Stack>
                  )
                }
              />
            </CardRoot>

            <Stack direction="row" gap={6}>
              <EditableCard
                title="Primary Service Area"
                fieldName="primaryServiceArea"
                control={control}
                error={errors.primaryServiceArea}
                isEditing={isEditing}
                className={professionalClasses.card}
              />
              <EditableCard
                title="City"
                fieldName="city"
                control={control}
                error={errors.city}
                isEditing={isEditing}
                placeholder="Not specified"
                className={professionalClasses.card}
              />
            </Stack>

            <Stack direction="row" gap={6}>
              <EditableCard
                title="State"
                fieldName="state"
                control={control}
                error={errors.state}
                isEditing={isEditing}
                placeholder="Not specified"
                className={professionalClasses.card}
              />
              <EditableCard
                title="Country"
                fieldName="country"
                control={control}
                error={errors.country}
                isEditing={isEditing}
                placeholder="Not specified"
                className={professionalClasses.card}
              />
            </Stack>

            <EditableCard
              title="Full Address"
              fieldName="fullAddress"
              control={control}
              error={errors.fullAddress}
              isEditing={isEditing}
              placeholder="Not specified"
              className={professionalClasses.card}
            />

            <EditableCard
              title="Zip Code"
              fieldName="zipCode"
              control={control}
              error={errors.zipCode}
              isEditing={isEditing}
              placeholder="Not specified"
              className={professionalClasses.card}
            />
          </Stack>
        </form>

        <CardRoot alignItems="start" gap={4}>
          <Title>Performance Statistics</Title>
          <Stack direction="row" gap={2} width="100%">
            <PerformanceCard>
              <IconWrapper>
                <CircleCheckBigIcon size={24} />
              </IconWrapper>
              <Stack>
                <Typography variant="h4Regular">45</Typography>
                <Typography>Completed Transactions</Typography>
              </Stack>
            </PerformanceCard>

            <PerformanceCard>
              <IconWrapper>
                <StarIcon size={24} />
              </IconWrapper>
              <Stack>
                <Typography variant="h4Regular">4.8</Typography>
                <Typography>Average Rating</Typography>
              </Stack>
            </PerformanceCard>

            <PerformanceCard>
              <IconWrapper>
                <Building2Icon size={24} />
              </IconWrapper>
              <Stack>
                <Typography variant="h4Regular">2</Typography>
                <Typography>Active Properties</Typography>
              </Stack>
            </PerformanceCard>
          </Stack>
        </CardRoot>

        <CardRoot alignItems="start">
          <Title>Agent Badge (Default)</Title>
          <Badge direction="row" alignItems="center" gap={0.5}>
            <MedalIcon height={24} width={24} />
            <Typography variant="textMdRegular">Gold</Typography>
          </Badge>
        </CardRoot>
      </Stack>

      <Stack direction="row" justifyContent="space-between" gap={6}>
        <Stack direction="row" gap={6}>
          <Button
            variant="outlined"
            borderRadiusStyles="round"
            iconOnly
            onClick={() => goToTab(TabsValue.PROFILE)}
          >
            <MoveLeftIcon size={16} />
          </Button>
          <Button
            variant="outlined"
            borderRadiusStyles="round"
            iconOnly
            onClick={() => goToTab(TabsValue.BUSINESS)}
          >
            <MoveRightIcon size={16} />
          </Button>
        </Stack>

        <Stack direction="row" gap={6}>
          {isEditing ? (
            <>
              <NavigationButton onClick={handleCancel}>Cancel</NavigationButton>
              <NavigationButton
                onClick={handleSubmit(handleSave)}
                disabled={!isDirty}
              >
                Save
              </NavigationButton>
            </>
          ) : (
            <NavigationButton onClick={handleEdit}>Edit</NavigationButton>
          )}
        </Stack>
      </Stack>
    </Root>
  );
};

export default Professional;
