import axios from 'axios';
import { API_BASE } from './base';

const api = axios.create({
    baseURL: API_BASE || '/',
});

export const getProducts = () => api.get('/products');
export const getOrders = () => api.get('/orders');
export const addProduct = (productData, token) =>
    api.post('/products', productData, {
        headers: { Authorization: `Bearer ${token}` },
    });

export default api;
