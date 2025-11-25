import React, { useState, useMemo, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { getClients, type Client } from "../api/clientApi";
import {
  Paper, Typography, TextField, Box, Button, CircularProgress,
} from "@mui/material";
import { ClientTable } from "../components/client/ClientTable";
import { useNavigate } from "react-router-dom";

const ClientListPage: React.FC = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const { data, isLoading, error } = useQuery<Client[]>({
    queryKey: ["clients"],
    queryFn: getClients,
  });

  const handleChangeSearch = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setSearch(event.target.value);
    },
    []
  );

  const filteredClients = useMemo(() => {
    if (!data) return [];
    const term = search.toLowerCase();
    return data.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.email.toLowerCase().includes(term)
    );
  }, [data, search]);

  const handleNewClient = useCallback(() => {
    navigate("/clients/new");
  }, [navigate]);

  return (
    <Paper sx={{ p: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">Clients</Typography>
        <Button variant="contained" onClick={handleNewClient}>
          New Client
        </Button>
      </Box>

      <TextField
        label="Search by name or email"
        fullWidth
        margin="normal"
        value={search}
        onChange={handleChangeSearch}
      />

      {isLoading && (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Typography color="error" mt={2}>
          Failed to load clients.
        </Typography>
      )}

      {data && <ClientTable clients={filteredClients} />}
    </Paper>
  );
};

export default ClientListPage;
