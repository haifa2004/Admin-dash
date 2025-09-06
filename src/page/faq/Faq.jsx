import * as React from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  AccordionActions,
  Typography,
  Button,
  Box,
  Paper,
  Divider,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function Faq() {
  return (
    <Box sx={{ p: 4, backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
        Frequently Asked Questions
      </Typography>

      <Paper elevation={3} sx={{ borderRadius: 3, overflow: 'hidden' }}>
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1" fontWeight="bold">
              How do I reset my password?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2">
              To reset your password, go to Settings &gt; Security and click on "Reset Password".
              Follow the instructions sent to your email.
            </Typography>
          </AccordionDetails>
        </Accordion>
        <Divider />

        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1" fontWeight="bold">
              Where can I manage my team?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2">
              Team management is available under the "Team" tab in the left sidebar.
              You can add or remove members, assign roles, and set permissions.
            </Typography>
          </AccordionDetails>
        </Accordion>
        <Divider />

        <Accordion defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1" fontWeight="bold">
              How do I contact support?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2">
              If you're experiencing issues, click on the "Help" icon in the top right corner
              and choose "Contact Support". Our team will get back to you shortly.
            </Typography>
          </AccordionDetails>
          <AccordionActions>
            <Button color="inherit">Cancel</Button>
            <Button variant="contained" color="primary">
              Contact
            </Button>
          </AccordionActions>
        </Accordion>
      </Paper>
    </Box>
  );
}
