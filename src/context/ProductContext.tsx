import { createContext, useState, Context } from 'react';
// import products from '../modules/product/products.json';

interface ProductType {
  _id: string;
  name: string;
  category: string;
  picture: string;
  description: string;
  price: number;
}

interface ProductContextType {
  selectedProduct: ProductType;
  setSelectedProduct: any;
  productList: Array<ProductType>;
  setProductList: any;
  productToDelete: ProductType;
  setProductToDelete: any;
  showProdEditForm: any;
  setShowProdEditForm: any;
}

const initialSelectedProduct = {
  _id: '',
  name: '',
  category: '',
  picture: '',
  description: '',
  price: 0
};

const initialProductList: Array<ProductType> = [];

export const ProductContext: Context<ProductContextType> = createContext({
  selectedProduct: initialSelectedProduct,
  setSelectedProduct: (selectedProduct: ProductType) => {},
  productList: initialProductList,
  setProductList: (productList: Array<ProductType>) => {},
  productToDelete: initialSelectedProduct,
  setProductToDelete: (productToDelete: ProductType) => {},
  showProdEditForm: false,
  setShowProdEditForm: (showProdEditForm: boolean) => {}
});

export const ProductProvider = ({ children }: any) => {
  const [selectedProduct, setSelectedProduct] = useState(
    initialSelectedProduct
  );
  const [showProdEditForm, setShowProdEditForm] = useState(false);
  const [productList, setProductList] = useState(initialProductList);
  const [productToDelete, setProductToDelete] = useState(
    initialSelectedProduct
  );

  return (
    <ProductContext.Provider
      value={{
        selectedProduct,
        setSelectedProduct,
        productList,
        setProductList,
        productToDelete,
        setProductToDelete,
        showProdEditForm,
        setShowProdEditForm
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
