import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import {
  Stack,
  TextField,
  Switch,
  FormControlLabel,
  InputAdornment,
  IconButton,
} from '@mui/material';
import {
  MoveLeftIcon,
  EyeIcon,
  EyeOffIcon,
  CheckCircleIcon,
} from 'lucide-react';

import Button from '../../../../components/Button';
import Typography from '../../../../components/Typography';
import { TabsValue } from '../../types';
import { NavigationButton, Title } from '../styles';
import { CardRoot, Root, VerificationRow, StatusChip } from './styles';

// Zod validation schema
const securitySchema = z
  .object({
    currentPassword: z.string().min(6, 'Current password is required'),
    newPassword: z
      .string()
      .min(8, 'New password must be at least 8 characters'),
    confirmPassword: z.string().min(8, 'Please confirm your new password'),
    emailVerification: z.string().email('Please enter a valid email address'),
    phoneVerification: z.string().min(10, 'Please enter a valid phone number'),
    documentVerification: z.string().min(5, 'Document ID is required'),
    profileApproval: z.string().min(2, 'Profile information is required'),
    twoFactorEnabled: z.boolean(),
    twoFactorPhone: z.string().optional(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type SecurityFormData = z.infer<typeof securitySchema>;

export interface SecurityProps {
  goToTab: (newValue: TabsValue) => void;
}

const Security = ({ goToTab }: SecurityProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  // Mock verification statuses
  const [verificationStatus, setVerificationStatus] = useState({
    email: 'Verified',
    phone: 'Verified',
    document: 'Verified',
    profile: 'Approved',
  });

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<SecurityFormData>({
    resolver: zodResolver(securitySchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
      emailVerification: 'rajesh@findleagents.com',
      phoneVerification: '+91 9876543210',
      documentVerification: 'AADHAR-1234-5678-9012',
      profileApproval: 'Real Estate Agent Profile',
      twoFactorEnabled: false,
      twoFactorPhone: '+91 9876543210',
    },
  });

  const twoFactorEnabled = watch('twoFactorEnabled');

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    reset();
    setIsEditing(false);
  };

  const handleSave = (data: SecurityFormData) => {
    console.log('Saving security data:', data);
    setIsEditing(false);
    reset();
  };

  const handleVerify = (field: keyof typeof verificationStatus) => {
    console.log(`Verifying ${field}`);
    setVerificationStatus((prev) => ({
      ...prev,
      [field]: 'Pending',
    }));
  };

  const togglePasswordVisibility = (field: keyof typeof showPasswords) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'verified':
      case 'approved':
        return '#10B981';
      case 'pending':
        return '#F59E0B';
      default:
        return '#EF4444';
    }
  };

  const inputSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 2,
      backgroundColor: '#F8F9FA',
      '& fieldset': { borderColor: '#E5E7EB' },
      '&:hover fieldset': { borderColor: '#D1D5DB' },
      '&.Mui-focused fieldset': { borderColor: '#3B82F6' },
      '&.Mui-error fieldset': { borderColor: '#EF4444' },
    },
    '& .MuiInputBase-input': {
      padding: '12px 14px',
      fontSize: '14px',
      lineHeight: '20px',
    },
    '& .MuiFormHelperText-root': {
      marginLeft: 0,
      marginTop: '6px',
      fontSize: '12px',
    },
  };

  // Verify button styled like NavigationButton
  const VerifyButton = ({ onClick }: { onClick: () => void }) => (
    <button
      onClick={onClick}
      style={{
        padding: '8px 16px',
        borderRadius: '8px',
        border: '1px solid #D1D5DB',
        backgroundColor: '#FFFFFF',
        color: '#374151',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '500',
        transition: 'all 0.2s ease',
        minWidth: 'auto',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#F9FAFB';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = '#FFFFFF';
      }}
    >
      Verify
    </button>
  );

  return (
    <Root gap={6}>
      <Stack flex={1} gap={4} overflow="auto" pr={4}>
        <form onSubmit={handleSubmit(handleSave)}>
          <Stack gap={4}>
            {/* Password Management Section */}
            <CardRoot alignItems="start">
              <Typography variant="paragraphRegular">
                Password Management
              </Typography>
              {isEditing ? (
                <Stack gap={3} width="100%">
                  <Title>Change your account password</Title>

                  <Controller
                    name="currentPassword"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        type={showPasswords.current ? 'text' : 'password'}
                        placeholder="Current Password"
                        error={!!errors.currentPassword}
                        helperText={errors.currentPassword?.message}
                        variant="outlined"
                        size="small"
                        fullWidth
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={() =>
                                  togglePasswordVisibility('current')
                                }
                                edge="end"
                                sx={{ mr: -1 }}
                              >
                                {showPasswords.current ? (
                                  <EyeOffIcon size={20} />
                                ) : (
                                  <EyeIcon size={20} />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        sx={inputSx}
                      />
                    )}
                  />

                  <Controller
                    name="newPassword"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        type={showPasswords.new ? 'text' : 'password'}
                        placeholder="New Password"
                        error={!!errors.newPassword}
                        helperText={errors.newPassword?.message}
                        variant="outlined"
                        size="small"
                        fullWidth
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={() => togglePasswordVisibility('new')}
                                edge="end"
                                sx={{ mr: -1 }}
                              >
                                {showPasswords.new ? (
                                  <EyeOffIcon size={20} />
                                ) : (
                                  <EyeIcon size={20} />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        sx={inputSx}
                      />
                    )}
                  />

                  <Controller
                    name="confirmPassword"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        type={showPasswords.confirm ? 'text' : 'password'}
                        placeholder="Confirm New Password"
                        error={!!errors.confirmPassword}
                        helperText={errors.confirmPassword?.message}
                        variant="outlined"
                        size="small"
                        fullWidth
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={() =>
                                  togglePasswordVisibility('confirm')
                                }
                                edge="end"
                                sx={{ mr: -1 }}
                              >
                                {showPasswords.confirm ? (
                                  <EyeOffIcon size={20} />
                                ) : (
                                  <EyeIcon size={20} />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        sx={inputSx}
                      />
                    )}
                  />
                </Stack>
              ) : (
                <>
                  <Title>
                    Manage your account password and security settings.
                  </Title>
                  <Button variant="outlined">Reset Password</Button>
                </>
              )}
            </CardRoot>

            {/* Account Verification Status Section */}
            <CardRoot>
              <Typography variant="paragraphRegular">
                {isEditing
                  ? 'Account Verification Status'
                  : 'Account Verification'}
              </Typography>

              <VerificationRow>
                <Stack flex={1} gap={2}>
                  <Title>Email Verification</Title>
                  {isEditing ? (
                    <Controller
                      name="emailVerification"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          type="email"
                          placeholder="Enter email address"
                          error={!!errors.emailVerification}
                          helperText={errors.emailVerification?.message}
                          variant="outlined"
                          size="small"
                          fullWidth
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                {/* <VerifyButton
                                  onClick={() => handleVerify('email')}
                                /> */}

                                <Button
                                  onClick={() => handleVerify('email')}
                                  sx={{ height: 10 }}
                                >
                                  Verify
                                </Button>
                              </InputAdornment>
                            ),
                          }}
                          sx={inputSx}
                        />
                      )}
                    />
                  ) : null}
                </Stack>
                {!isEditing && (
                  <Stack direction="row" alignItems="center" gap={2}>
                    <StatusChip
                      statusColor={getStatusColor(verificationStatus.email)}
                    >
                      {verificationStatus.email}
                    </StatusChip>
                  </Stack>
                )}
              </VerificationRow>

              <VerificationRow>
                <Stack flex={1} gap={2}>
                  <Title>Phone Verification</Title>
                  {isEditing ? (
                    <Controller
                      name="phoneVerification"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          type="tel"
                          placeholder="Enter phone number"
                          error={!!errors.phoneVerification}
                          helperText={errors.phoneVerification?.message}
                          variant="outlined"
                          size="small"
                          fullWidth
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <Button
                                  onClick={() => handleVerify('phone')}
                                  sx={{ height: 10 }}
                                >
                                  Verify
                                </Button>
                              </InputAdornment>
                            ),
                          }}
                          sx={inputSx}
                        />
                      )}
                    />
                  ) : null}
                </Stack>
                {!isEditing && (
                  <Stack direction="row" alignItems="center" gap={2}>
                    <StatusChip
                      statusColor={getStatusColor(verificationStatus.phone)}
                    >
                      {verificationStatus.phone}
                    </StatusChip>
                  </Stack>
                )}
              </VerificationRow>

              <VerificationRow>
                <Stack flex={1} gap={2}>
                  <Title>Document Verification</Title>
                  {isEditing ? (
                    <Controller
                      name="documentVerification"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          placeholder="Enter document ID"
                          error={!!errors.documentVerification}
                          helperText={errors.documentVerification?.message}
                          variant="outlined"
                          size="small"
                          fullWidth
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                {/* <VerifyButton
                                  onClick={() => handleVerify('document')}
                                /> */}
                                <Button
                                  onClick={() => handleVerify('document')}
                                  sx={{ height: 10 }}
                                >
                                  Verify
                                </Button>
                              </InputAdornment>
                            ),
                          }}
                          sx={inputSx}
                        />
                      )}
                    />
                  ) : null}
                </Stack>
                {!isEditing && (
                  <Stack direction="row" alignItems="center" gap={2}>
                    <StatusChip
                      statusColor={getStatusColor(verificationStatus.document)}
                    >
                      {verificationStatus.document}
                    </StatusChip>
                  </Stack>
                )}
              </VerificationRow>

              <VerificationRow>
                <Stack flex={1} gap={2}>
                  <Title>Profile Approval</Title>
                  {isEditing ? (
                    <Controller
                      name="profileApproval"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          placeholder="Enter profile information"
                          error={!!errors.profileApproval}
                          helperText={errors.profileApproval?.message}
                          variant="outlined"
                          size="small"
                          fullWidth
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                {/* <VerifyButton
                                  onClick={() => handleVerify('profile')}
                                /> */}

                                <Button
                                  onClick={() => handleVerify('profile')}
                                  sx={{ height: 10 }}
                                >
                                  Verify
                                </Button>
                              </InputAdornment>
                            ),
                          }}
                          sx={inputSx}
                        />
                      )}
                    />
                  ) : null}
                </Stack>
                {!isEditing && (
                  <Stack direction="row" alignItems="center" gap={2}>
                    <StatusChip
                      statusColor={getStatusColor(verificationStatus.profile)}
                    >
                      {verificationStatus.profile}
                    </StatusChip>
                  </Stack>
                )}
              </VerificationRow>
            </CardRoot>
          </Stack>
        </form>

        {/* Two-Factor Authentication Section */}
        <CardRoot alignItems="start">
          <Typography variant="paragraphRegular">
            Two-Factor Authentication
          </Typography>
          {isEditing ? (
            <Stack gap={3} width="100%">
              <Title>
                Configure two-factor authentication for enhanced security
              </Title>

              <Controller
                name="twoFactorEnabled"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={<Switch {...field} checked={field.value} />}
                    label="Enable Two-Factor Authentication"
                    sx={{
                      '& .MuiFormControlLabel-label': {
                        fontSize: '14px',
                        fontWeight: 500,
                      },
                    }}
                  />
                )}
              />

              {twoFactorEnabled && (
                <Controller
                  name="twoFactorPhone"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      type="tel"
                      placeholder="Enter phone number for 2FA"
                      error={!!errors.twoFactorPhone}
                      helperText={errors.twoFactorPhone?.message}
                      variant="outlined"
                      size="small"
                      fullWidth
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <VerifyButton
                              onClick={() => console.log('Verify 2FA phone')}
                            />
                          </InputAdornment>
                        ),
                      }}
                      sx={inputSx}
                    />
                  )}
                />
              )}
            </Stack>
          ) : (
            <>
              <Title>Add an extra layer of security to your account.</Title>
              <Button variant="outlined">Enable 2FA</Button>
            </>
          )}
        </CardRoot>
      </Stack>

      <Stack direction="row" justifyContent="space-between" gap={6}>
        <Stack direction="row" gap={6}>
          <Button
            variant="outlined"
            borderRadiusStyles="round"
            iconOnly
            onClick={() => goToTab(TabsValue.DOCUMENTS)}
          >
            <MoveLeftIcon size={16} />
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
                Save Changes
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

export default Security;
