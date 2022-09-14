import apiClient from '../apiClient';

interface ProductListResponse {
  data: Array<any>;
}

export const getProducts = async () => {
  const { data } = await apiClient.get<ProductListResponse>('/products');
  console.log('get data: ', data);
  return data;
};

export const postProduct = async (product: any) => {
  const { data } = await apiClient.post('/products', product);
  console.log('post data: ', data);
  return data;
};

export const putProduct = async (id: any, product: any) => {
  const { data } = await apiClient.put(`/products/${id}`, product);
  console.log('put data: ', data);
  return data;
};

export const deleteProduct = async (id: any) => {
  const { data } = await apiClient.delete(`/products/${id}`);
  console.log('delete data: ', data);
  return data;
};
