import React from "react";
import { Paper, Typography } from "@mui/material";

const DashboardPage: React.FC = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" mb={2}>
        Dashboard - Welcome to DataArt
      </Typography>
      <Typography>
        <h1>Writing markup with JSX</h1>
        <p>The markup syntax you’ve seen above is called JSX.<br /> It is optional, but most React projects use JSX for its convenience. <br />
        All of the tools we recommend for local development support JSX out of the box.</p>
      </Typography>
    </Paper>
  );
};

export default DashboardPage;
