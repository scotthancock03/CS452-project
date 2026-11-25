import React from 'react';
import { Box, Paper, Typography, Divider } from '@mui/material';
import { styles } from './AboutUs.styles';

const SECTIONS = [
  {
    title: 'What We Offer',
    body: 'Our platform allows users to easily add, update, delete, search, and filter products while keeping track of current stock levels.',
  },
  {
    title: 'Built for Flexibility and Reliability',
    body: 'Built with the MERN stack, our application provides a responsive and user-friendly experience with reliable data management and error handling.',
  },
  {
    title: 'Our Vision',
    body: 'Our goal is to create a simple and effective inventory management solution that can grow and adapt to the needs of different businesses.',
  },
];

function AboutUs() {
  return (
    <Box sx={styles.container}>
      <Paper elevation={0} sx={styles.paper}>
        <Box sx={styles.contentWrapper}>
          <Typography variant="h4" component="h1" sx={styles.title}>
            About Us
          </Typography>

          <Typography variant="body1" sx={styles.subtitle}>
            We are a team focused on making inventory management simple, organized, and efficient for businesses and organizations.
          </Typography>

          <Divider sx={styles.divider} />

          {SECTIONS.map((section) => (
            <Box key={section.title} sx={styles.sectionCard}>
              <Typography variant="h6" component="h2" sx={styles.sectionTitle}>
                {section.title}
              </Typography>
              <Typography variant="body1" sx={styles.sectionBody}>
                {section.body}
              </Typography>
            </Box>
          ))}
        </Box>
      </Paper>
    </Box>
  );
}

export default AboutUs;