import { createContext, useState, Context } from 'react';
import products from '../modules/product/products.json';

interface ProductType {
  id: string;
  name: string;
  brand: string;
  category: string;
  picture: string;
  description: string;
  price: number;
  currency: string;
}

interface ProductContextType {
  selectedProduct: ProductType;
  setSelectedProduct: any;
  productList: Array<ProductType>;
  setProductList: any;
  showProdEditForm: any;
  setShowProdEditForm: any;
}

const initialSelectedProduct = {
  id: '',
  name: '',
  brand: '',
  category: '',
  picture: '',
  description: '',
  price: 0,
  currency: ''
};

const initialProductList = products;

export const ProductContext: Context<ProductContextType> = createContext({
  selectedProduct: initialSelectedProduct,
  setSelectedProduct: (selectedProduct: ProductType) => {},
  productList: initialProductList,
  setProductList: (productList: Array<ProductType>) => {},
  showProdEditForm: false,
  setShowProdEditForm: (showProdEditForm: boolean) => {}
});

export const ProductProvider = ({ children }: any) => {
  const [selectedProduct, setSelectedProduct] = useState(
    initialSelectedProduct
  );
  const [showProdEditForm, setShowProdEditForm] = useState(false);
  const [productList, setProductList] = useState(initialProductList);

  return (
    <ProductContext.Provider
      value={{
        selectedProduct,
        setSelectedProduct,
        productList,
        setProductList,
        showProdEditForm,
        setShowProdEditForm
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
