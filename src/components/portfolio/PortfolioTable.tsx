
import React from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useNavigate } from "react-router-dom";
import { formatCurrency } from "../../utils/formatCurrency";
import type { Portfolio } from "../../api/portfolioApi";

type Props = {
  portfolios: Portfolio[];
};

const PortfolioTable: React.FC<Props> = ({ portfolios }) => {
  const navigate = useNavigate();

  return (
    <Table size="small">
      <TableHead>
        <TableRow>
          <TableCell>Name</TableCell>
          <TableCell>Client</TableCell>
          <TableCell>Currency</TableCell>
          <TableCell align="right">Total Value</TableCell>
          <TableCell align="right">P / L</TableCell>
          <TableCell align="center">Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {portfolios.map((p) => (
          <TableRow key={p.id} hover>
            <TableCell>{p.name}</TableCell>
            <TableCell>{p.clientName}</TableCell>
            <TableCell>{p.currency}</TableCell>
            <TableCell align="right">
              {formatCurrency(p.totalValue, p.currency)}
            </TableCell>
            <TableCell align="right">
              {formatCurrency(p.profitLoss, p.currency)}
            </TableCell>
            <TableCell align="center">
              <IconButton onClick={() => navigate(`/portfolios/${p.id}`)}>
                <VisibilityIcon />
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default PortfolioTable;
