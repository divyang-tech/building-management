import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { Stack } from '@mui/material';
import { MoveLeftIcon, MoveRightIcon } from 'lucide-react';
import { z } from 'zod';

import Button from '../../../../components/Button';
import { TabsValue } from '../../types';
import EditableCard from '../editable-card';
import { NavigationButton } from '../styles';
import { businessClasses, Root } from './styles';

// Zod validation schema
// const businessSchema = z.object({
//   registeredBusinessName: z.string().optional(),
//   businessRegistrationNumber: z.string().optional(),
//   reraRegistrationNumber: z.string().optional(),
//   gstTaxId: z.string().optional(),
//   corporateAddress: z.string().optional(),
// });

// Enhanced Zod validation schema with business-specific validations
const businessSchema = z.object({
  registeredBusinessName: z
    .string()
    .min(2, 'Business name must be at least 2 characters')
    .optional()
    .or(z.literal('')),
  businessRegistrationNumber: z
    .string()
    .regex(/^[A-Z0-9-]+$/, 'Invalid registration number format')
    .optional()
    .or(z.literal('')),
  reraRegistrationNumber: z
    .string()
    .regex(
      /^[A-Z]{2}RERA\/[A-Z0-9]+$/,
      'Invalid RERA format (e.g., KARERA/P/ABC/123)'
    )
    .optional()
    .or(z.literal('')),
  gstTaxId: z
    .string()
    .regex(
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
      'Invalid GST format'
    )
    .optional()
    .or(z.literal('')),
  corporateAddress: z
    .string()
    .min(10, 'Address must be at least 10 characters')
    .optional()
    .or(z.literal('')),
});

type BusinessFormData = z.infer<typeof businessSchema>;

export interface BusinessProps {
  goToTab: (newValue: TabsValue) => void;
}

const Business = ({ goToTab }: BusinessProps) => {
  const [isEditing, setIsEditing] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<BusinessFormData>({
    resolver: zodResolver(businessSchema),
    defaultValues: {
      registeredBusinessName: '',
      businessRegistrationNumber: '',
      reraRegistrationNumber: '',
      gstTaxId: '',
      corporateAddress: '',
    },
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    reset();
    setIsEditing(false);
  };

  const handleSave = (data: BusinessFormData) => {
    console.log('Saving business data:', data);
    setIsEditing(false);
  };

  return (
    <Root gap={6}>
      <Stack flex={1} gap={4} overflow="auto" pr={4}>
        <form onSubmit={handleSubmit(handleSave)}>
          <Stack gap={4}>
            <Stack direction="row" gap={6}>
              <EditableCard
                title="Registered Business Name"
                fieldName="registeredBusinessName"
                control={control}
                error={errors.registeredBusinessName}
                isEditing={isEditing}
                placeholder="Not applicable"
                className={businessClasses.card}
              />
              <EditableCard
                title="Business Registration Number"
                fieldName="businessRegistrationNumber"
                control={control}
                error={errors.businessRegistrationNumber}
                isEditing={isEditing}
                placeholder="Not applicable"
                className={businessClasses.card}
              />
            </Stack>

            <Stack direction="row" gap={6}>
              <EditableCard
                title="RERA Registration Number (India)"
                fieldName="reraRegistrationNumber"
                control={control}
                error={errors.reraRegistrationNumber}
                isEditing={isEditing}
                placeholder="Not applicable"
                className={businessClasses.card}
              />
              <EditableCard
                title="GST / Tax ID (If Applicable)"
                fieldName="gstTaxId"
                control={control}
                error={errors.gstTaxId}
                isEditing={isEditing}
                placeholder="Not applicable"
                className={businessClasses.card}
              />
            </Stack>

            <EditableCard
              title="Corporate Address"
              fieldName="corporateAddress"
              control={control}
              error={errors.corporateAddress}
              isEditing={isEditing}
              placeholder="Not applicable"
            />
          </Stack>
        </form>
      </Stack>

      <Stack direction="row" justifyContent="space-between" gap={6}>
        <Stack direction="row" gap={6}>
          <Button
            variant="outlined"
            borderRadiusStyles="round"
            iconOnly
            onClick={() => goToTab(TabsValue.PROFESSIONAL)}
          >
            <MoveLeftIcon size={16} />
          </Button>
          <Button
            variant="outlined"
            borderRadiusStyles="round"
            iconOnly
            onClick={() => goToTab(TabsValue.DOCUMENTS)}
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

export default Business;
