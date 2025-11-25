import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getPortfolios } from "../api/portfolioApi";
import { Typography, Paper, CircularProgress, Box } from "@mui/material";
import PortfolioTable from "../components/portfolio/PortfolioTable";

const PortfolioListPage: React.FC = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["portfolios"],
    queryFn: getPortfolios,
  });

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" mb={2}>
        Portfolios
      </Typography>

      {isLoading && (
        <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Typography color="error">
          Failed to load portfolios.
        </Typography>
      )}

      {data && <PortfolioTable portfolios={data} />}
    </Paper>
  );
};

export default PortfolioListPage;
