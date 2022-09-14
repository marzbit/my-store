import apiClient from '../apiClient';

interface ProductListResponse {
  data: Array<any>;
}

export const getProducts = async () => {
  const { data } = await apiClient.get<ProductListResponse>('/products');
  return data;
};

export const postProduct = async (product: any) => {
  const { data } = await apiClient.post('/products', product);
  return data;
};

export const putProduct = async (id: any, product: any) => {
  const { data } = await apiClient.put(`/products/${id}`, product);
  return data;
};

export const deleteProduct = async (id: any) => {
  const { data } = await apiClient.delete(`/products/${id}`);
  return data;
};
