import React, { useContext, useEffect } from 'react';
import { Box, DataTable, Layer, Text } from 'grommet';
import { FormEdit, FormTrash } from 'grommet-icons';
import {
  LittleButton,
  PictureAvatar,
  PictureBox,
  ProductListContainer
} from './ProductList.styles';
import ProductEdit from './ProductEdit';
import { ProductContext } from '../../context/ProductContext';
import Header from '../../components/Header';
import Services from '../../api';
// import axios from 'axios';

const ProductList = () => {
  const {
    productList,
    setProductList,
    setSelectedProduct,
    productToDelete,
    setProductToDelete,
    showProdEditForm,
    setShowProdEditForm
  } = useContext(ProductContext);

  useEffect(() => {
    Services.ProductService.getProducts()
      .then((data) => {
        console.log('data ', data);
        setProductList(data);
      })
      .catch((error) => console.log(error));
  }, []);

  const handleEditProduct = (product: any) => {
    console.log('edit: ', product);
    setSelectedProduct(product);
    setShowProdEditForm(true);
  };

  // const baseURL = 'http://localhost:5500/products';

  // useEffect(() => {
  //   axios.get(baseURL).then((response) => {
  //     setProductList(response.data);
  //     console.log('productList response : ', response.data);
  //   });
  // }, []);

  const handleDeleteProduct = (product: any) => {
    console.log('delete: ', product);
    const deleteOk = window.confirm(
      `Product: ${product.name} - Are you sure of delete this item?`
    );
    if (deleteOk) {
      setProductToDelete(product);
    }
  };

  useEffect(() => {
    console.log('productToDelete: ', productToDelete);
    if (productToDelete._id !== '') {
      Services.ProductService.deleteProduct(productToDelete._id)
        .then((response) => {
          console.log(response);
        })
        .catch((error) => console.log(error));
    }
  }, [productToDelete]);

  // useEffect(() => {
  //   console.log('productToDelete: ', productToDelete);
  //   if (productToDelete._id !== '') {
  //     axios.delete(`${baseURL}/${productToDelete._id}`).then((response) => {
  //       console.log(response);
  //     });
  //   }
  // }, [productToDelete]);

  const headerColumns = [
    {
      property: 'picture',
      header: (
        <Text>
          <strong>Picture</strong>
        </Text>
      )
    },
    {
      property: 'name',
      header: (
        <Text>
          <strong>Product Name</strong>
        </Text>
      ),
      size: '22%'
    },
    {
      property: 'description',
      header: (
        <Text>
          <strong>Description</strong>
        </Text>
      )
    },
    {
      property: 'category',
      header: (
        <Text>
          <strong>Category</strong>
        </Text>
      )
    },
    {
      property: 'price',
      header: (
        <Text>
          <strong>Price</strong>
        </Text>
      )
    },
    {
      property: 'options',
      header: (
        <Text>
          <strong>Options</strong>
        </Text>
      )
    }
  ];

  return (
    <>
      {showProdEditForm && (
        <Layer
          style={{ backgroundColor: 'transparent' }}
          onEsc={() => setShowProdEditForm(false)}
          onClickOutside={() => setShowProdEditForm(false)}
        >
          <ProductEdit />
        </Layer>
      )}

      <ProductListContainer fill gap="large">
        <Header firstText="Product" secondText="List" />
        <Box
          fill
          pad={{ vertical: 'small', horizontal: 'none' }}
          background="#F8F8F8"
          alignSelf="center"
          basis="full"
          elevation="medium"
          // border={{ color: 'brand', size: 'xsmall' }}
        >
          <DataTable
            columns={headerColumns}
            data={productList.map((item, idx) => {
              return {
                picture: (
                  <PictureBox>
                    <PictureAvatar src={item.picture} />
                  </PictureBox>
                ),
                name: item.name,
                description: item.description,
                category: item.category,
                price: `${item.price} USD`,
                options: (
                  <Box direction="row">
                    <Box pad={{ right: 'small' }}>
                      <LittleButton
                        primary
                        color="brand"
                        onClick={() => handleEditProduct(item)}
                      >
                        <FormEdit color="white" />
                      </LittleButton>
                    </Box>
                    <LittleButton
                      primary
                      color="secBrand"
                      onClick={() => handleDeleteProduct(item)}
                    >
                      <FormTrash color="white" />
                    </LittleButton>
                  </Box>
                )
              };
            })}
            step={4}
            fill
            pad={{ horizontal: 'medium', vertical: 'small' }}
            verticalAlign="top"
            paginate={true}
            background={{
              body: ['white', '#F8F8F8']
            }}
          />
        </Box>
      </ProductListContainer>
    </>
  );
};

export default ProductList;
