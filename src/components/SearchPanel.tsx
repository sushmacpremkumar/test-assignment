import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { TextField, Button, Stack } from '@mui/material';
import { Employee } from '../models/Employee';

interface Props {
  onSearch: (filters: Partial<Employee>) => void;
}

const SearchPanel: React.FC<Props> = ({ onSearch }) => {
  const { control, handleSubmit, reset } = useForm<Partial<Employee>>();

  const onSubmit = (data: Partial<Employee>) => {
    onSearch(data);
  };

  const handleReset = () => {
    reset();  
    onSearch({}); 
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack direction="row" spacing={2} mb={2}>
        <Controller
          name="firstName"
          control={control}
          render={({ field }) => <TextField label="First Name" {...field} />}
        />
        <Controller
          name="lastName"
          control={control}
          render={({ field }) => <TextField label="Last Name" {...field} />}
        />
        <Controller
          name="position"
          control={control}
          render={({ field }) => <TextField label="Position" {...field} />}
        />
        <Button type="submit" variant="contained" color="primary">Search</Button>
        <Button onClick={handleReset} variant="outlined">Reset</Button>
      </Stack>
    </form>
  );
};

export default SearchPanel;
