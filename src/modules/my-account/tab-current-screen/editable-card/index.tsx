import { type Control, Controller, type FieldError } from 'react-hook-form';

import { Stack, TextField } from '@mui/material';

import Typography from '../../../../components/Typography';
import { CardRoot, Title, Value } from '../styles';

interface EditableCardProps {
  title: string;
  fieldName: string;
  control: Control<any>;
  error?: FieldError;
  isEditing: boolean;
  placeholder?: string;
  type?: string;
  className?: string;
}

const EditableCard = ({
  title,
  fieldName,
  control,
  error,
  isEditing,
  placeholder = '',
  type = 'text',
  className,
}: EditableCardProps) => {
  return (
    <CardRoot className={className}>
      <Title>{title}</Title>
      <Controller
        name={fieldName}
        control={control}
        render={({ field }) =>
          isEditing ? (
            <TextField
              {...field}
              type={type}
              placeholder={placeholder}
              error={!!error}
              helperText={error?.message}
              variant="outlined"
              size="small"
              fullWidth
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2, // Rounded corners
                  backgroundColor: '#F8F9FA', // Light background
                  fontSize: '14px',
                  '& fieldset': {
                    borderColor: '#E5E7EB',
                  },
                  '&:hover fieldset': {
                    borderColor: '#D1D5DB',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#3B82F6',
                    borderWidth: '2px',
                  },
                  '&.Mui-error fieldset': {
                    borderColor: '#EF4444',
                  },
                },
                '& .MuiInputBase-input': {
                  padding: '12px 14px', // Comfortable padding
                  fontSize: '14px',
                  lineHeight: '20px',
                  color: 'inherit',
                  fontFamily: 'inherit',
                  '&::placeholder': {
                    color: 'rgba(0, 0, 0, 0.6)',
                    opacity: 1,
                  },
                },
                '& .MuiFormHelperText-root': {
                  marginLeft: 0,
                  marginTop: '6px',
                  fontSize: '12px',
                  color: '#EF4444',
                  fontWeight: 400,
                },
              }}
            />
          ) : (
            <Value>{field.value || placeholder}</Value>
          )
        }
      />
    </CardRoot>
  );
};

export default EditableCard;
