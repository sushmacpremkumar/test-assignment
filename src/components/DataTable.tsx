import React from 'react';
import { Employee } from '../models/Employee';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Paper,
  Typography
} from '@mui/material';

interface Props {
  data: Employee[];
}

const DataTable: React.FC<Props> = ({ data }) => {
  if (data.length === 0) {
    return <Typography variant="body1" sx={{ p: 2 }}>No records found.</Typography>;
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead sx={{ backgroundColor: '#1976d2' }}>
          <TableRow>
            <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>First Name</TableCell>
            <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Last Name</TableCell>
            <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Address</TableCell>
            <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Phone</TableCell>
            <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Position</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map(emp => (
            <TableRow key={emp.id} hover>
              <TableCell>{emp.firstName}</TableCell>
              <TableCell>{emp.lastName}</TableCell>
              <TableCell>{emp.address}</TableCell>
              <TableCell>{emp.phone}</TableCell>
              <TableCell>{emp.position}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default DataTable;
