import * as React from 'react';
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from '@mui/material/Typography';

export default function Test() {
  return (
    <Stack spacing={2} direction="row">
      <Button variant="contained">Test</Button>
      <Button variant="outlined">Contained</Button>
      <Button variant="text">Outlined</Button>
      <Typography variant="h1" gutterBottom>
        h1. Heading
      </Typography>
    </Stack>
  );
}
