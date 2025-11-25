import React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { Box, Container } from "@mui/material";
import Navbar from "./Navbar";

const AppLayout: React.FC = () => {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <Container sx={{ mt: 4, mb: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
};

export default AppLayout;
