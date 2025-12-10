import React, { useState } from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';
import SearchPanel from '../components/SearchPanel';
import DataTable from '../components/DataTable';
import { Employee } from '../models/Employee';
import { getEmployees } from '../api/employeeApi';

const Home: React.FC = () => {
  const [data, setData] = useState<Employee[]>([]);

  const handleSearch = async (filters: Partial<Employee>) => {
    const allData = await getEmployees();
    const results = allData.filter(emp =>
      (!filters.firstName || emp.firstName.toLowerCase().includes(filters.firstName.toLowerCase())) &&
      (!filters.lastName || emp.lastName.toLowerCase().includes(filters.lastName.toLowerCase())) &&
      (!filters.position || emp.position.toLowerCase().includes(filters.position.toLowerCase()))
    );
    setData(results);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Employee Details
      </Typography>
      <SearchPanel onSearch={handleSearch} />
      <Paper elevation={3} sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Search Results
        </Typography>
        <Box sx={{ overflowX: 'auto' }}>
          <DataTable data={data} />
        </Box>
      </Paper>
    </Container>
  );
};

export default Home;
