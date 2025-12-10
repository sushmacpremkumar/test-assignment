import axios from 'axios';
import { Employee } from '../models/Employee';

const API_URL = 'http://localhost:3001/employees';

export const getEmployees = async (filters?: Partial<Employee>): Promise<Employee[]> => {
  const query = filters
    ? '?' +
      Object.entries(filters)
        .filter(([_, value]) => value !== undefined && value !== '')
        .map(([key, value]) => `${key}_like=${value}`)
        .join('&')
    : '';
  const response = await axios.get<Employee[]>(API_URL + query);
  return response.data;
};
