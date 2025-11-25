import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getPortfolioById } from "../api/portfolioApi";
import { Paper, Typography, CircularProgress, Box } from "@mui/material";
import { formatCurrency } from "../utils/formatCurrency";

const PortfolioDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading, error } = useQuery({
    queryKey: ["portfolio", id],
    queryFn: () => getPortfolioById(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !data) {
    return <Typography color="error">Portfolio not found.</Typography>;
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" mb={2}>
        {data.name}
      </Typography>
      <Typography>Client: {data.clientName}</Typography>
      <Typography>Currency: {data.currency}</Typography>
      <Typography>
        Total Value: {formatCurrency(data.totalValue, data.currency)}
      </Typography>
      <Typography>
        P / L: {formatCurrency(data.profitLoss, data.currency)}
      </Typography>

      {/* Aqui depois você pode adicionar tabela de assets, gráficos, etc. */}
    </Paper>
  );
};

export default PortfolioDetailPage;
