import React from 'react';
import { Button, Stack, TextField, Box, InputLabel, FormControl, NativeSelect } from '@mui/material';
import { useForm } from 'react-hook-form';

export default function Form() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}
      noValidate
      autoComplete="off"
    >
      <Stack direction="row" gap={2}>
        <TextField
          {...register('firstName')}
          sx={{ flex: 1 }}
          label="First Name"
          variant="filled"
        />
        <TextField
          {...register('lastName')}
          sx={{ flex: 1 }}
          label="Last Name"
          variant="filled"
        />
      </Stack>
      <TextField {...register('email')} label="Email" variant="filled" />
      <TextField {...register('contact')} label="Contact Number" variant="filled" />
      <TextField {...register('address1')} label="Address 1" variant="filled" />
      <TextField {...register('address2')} label="Address 2" variant="filled" />
      <FormControl fullWidth>
        <InputLabel variant="standard" htmlFor="role">Post</InputLabel>
        <NativeSelect
          {...register('role')}
          defaultValue="Admin"
          inputProps={{
            name: 'role',
            id: 'role',
          }}
        >
          <option value="User">User</option>
          <option value="Manager">Manager</option>
          <option value="Admin">Admin</option>
        </NativeSelect>
      </FormControl>
      <Button type="submit">Create New User</Button>
    </Box>
  );
}
