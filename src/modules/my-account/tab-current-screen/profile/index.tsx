import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { Stack, TextField } from '@mui/material';
import { MoveRightIcon } from 'lucide-react';
import { z } from 'zod';

import MedalIcon from '../../../../assets/icons/medal.svg?react';
import profile from '../../../../assets/images/profile.png';
import profileBG from '../../../../assets/images/profile-bg.png';
import Button from '../../../../components/Button';
import Typography from '../../../../components/Typography';
import { TabsValue } from '../../types';
import Card from '../card';
import EditableCard from '../editable-card'; // New component we'll create
import { CardRoot, NavigationButton, Title } from '../styles';
import {
  Badge,
  Chip,
  Image,
  ImageWrapper,
  profileClasses,
  ProfileImageWrapper,
  ProfileRoot,
  Root,
  StyledTypo,
} from './styles';

// Zod validation schema
const profileSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  professionalTitle: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  whatsappNumber: z.string().min(10, 'Please enter a valid phone number'),
  languages: z.array(z.string()).min(1, 'At least one language is required'),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export interface ProfileProps {
  goToTab: (newValue: TabsValue) => void;
}

const Profile = ({ goToTab }: ProfileProps) => {
  const [isEditing, setIsEditing] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: 'Rajesh Kumar',
      professionalTitle: '',
      email: 'rajesh@findleagents.com',
      whatsappNumber: '3891 Ranchview Dr. Richardson, California 62639',
      languages: ['English', 'Hindi', 'Kannada'],
    },
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    reset();
    setIsEditing(false);
  };

  const handleSave = (data: ProfileFormData) => {
    console.log('Saving profile data:', data);
    // Here you would typically call an API to save the data
    setIsEditing(false);
  };

  return (
    <Root gap={6}>
      <Stack flex={1} gap={24} overflow="auto" pr={4}>
        <Stack position="relative">
          <ImageWrapper>
            <Image src={profileBG} />
          </ImageWrapper>
          <ProfileRoot direction="row" alignItems="end" gap={3}>
            <ProfileImageWrapper>
              <Image src={profile} style={{ borderRadius: 100 }} />
            </ProfileImageWrapper>
            <Stack gap={1}>
              <Typography variant="h5Regular">Rajesh Kumar</Typography>
              <Stack direction="row" alignItems="center" gap={2}>
                <Badge direction="row" alignItems="center" gap={0.5}>
                  <MedalIcon height={24} width={24} />
                  <Typography variant="textMdRegular">Gold</Typography>
                </Badge>
                <StyledTypo variant="textMdRegular">8+ years</StyledTypo>
              </Stack>
            </Stack>
          </ProfileRoot>
        </Stack>

        <form onSubmit={handleSubmit(handleSave)}>
          <Stack flex={1} gap={4}>
            <Stack direction="row" gap={6}>
              <EditableCard
                title="Full Name"
                fieldName="fullName"
                control={control}
                error={errors.fullName}
                isEditing={isEditing}
                className={profileClasses.card}
              />
              <EditableCard
                title="Professional Title"
                fieldName="professionalTitle"
                control={control}
                error={errors.professionalTitle}
                isEditing={isEditing}
                placeholder="Not specified"
                className={profileClasses.card}
              />
            </Stack>
            <Stack direction="row" gap={6}>
              <EditableCard
                title="Email Address"
                fieldName="email"
                control={control}
                error={errors.email}
                isEditing={isEditing}
                type="email"
                className={profileClasses.card}
              />
              <EditableCard
                title="WhatsApp Number"
                fieldName="whatsappNumber"
                control={control}
                error={errors.whatsappNumber}
                isEditing={isEditing}
                className={profileClasses.card}
              />
            </Stack>

            <CardRoot>
              <Title>Languages Spoken</Title>
              <Stack direction="row" gap={1}>
                <Chip>
                  <Typography variant="textMdRegular" color="common.black">
                    English
                  </Typography>
                </Chip>
                <Chip>
                  <Typography variant="textMdRegular" color="common.black">
                    Hindi
                  </Typography>
                </Chip>
                <Chip>
                  <Typography variant="textMdRegular" color="common.black">
                    Kannada
                  </Typography>
                </Chip>
              </Stack>
            </CardRoot>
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
            <MoveRightIcon size={16} />
          </Button>
        </Stack>
        <Stack direction="row" gap={6}>
          {isEditing ? (
            <>
              <NavigationButton onClick={handleCancel}>Cancel</NavigationButton>
              <NavigationButton
                type="submit"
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

export default Profile;
