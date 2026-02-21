import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const menuService = {
  getAllItems: () =>
    axios.get(`${API_BASE_URL}/menu`),

  getItemsByCategory: (category) =>
    axios.get(`${API_BASE_URL}/menu?category=${category}`),

  getItemById: (id) =>
    axios.get(`${API_BASE_URL}/menu/${id}`),
};

export default menuService;
