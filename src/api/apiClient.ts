import axios from 'axios';

const apiClient = axios.create({
  // baseURL: 'http://localhost:5500'
  baseURL: 'https://my-store-challenge.herokuapp.com'
});

export default apiClient;
