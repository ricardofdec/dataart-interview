import React from "react";
import {
  Table, TableHead, TableRow, TableCell, TableBody, IconButton
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useNavigate } from "react-router-dom";
import type { Client } from "../../api/clientApi";

type Props = {
  clients: Client[];
};

const ClientTableComponent: React.FC<Props> = ({ clients }) => {
  const navigate = useNavigate();

  return (
    <Table size="small">
      <TableHead>
        <TableRow>
          <TableCell>Name</TableCell>
          <TableCell>Email</TableCell>
          <TableCell>Risk Profile</TableCell>
          <TableCell>Created At</TableCell>
          <TableCell align="center">Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {clients.map((c) => (
          <TableRow key={c.id} hover>
            <TableCell>{c.name}</TableCell>
            <TableCell>{c.email}</TableCell>
            <TableCell>{c.riskProfile}</TableCell>
            <TableCell>{new Date(c.createdAt).toLocaleDateString()}</TableCell>
            <TableCell align="center">
              <IconButton onClick={() => navigate(`/clients/${c.id}`)}>
                <VisibilityIcon />
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

// React.memo = componente puro (evita re-renders desnecessários)
export const ClientTable = React.memo(ClientTableComponent);
