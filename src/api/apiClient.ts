import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:5500'
});

export default apiClient;
