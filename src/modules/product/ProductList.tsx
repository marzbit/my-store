import React, { useContext } from 'react';
import { Box, DataTable, Layer, Text } from 'grommet';
import { FormEdit, FormTrash } from 'grommet-icons';
import {
  LittleButton,
  PictureAvatar,
  PictureBox,
  ProductListContainer,
  TitleBigText,
  TitleSmallText,
  VerticalLine
} from './ProductList.styles';
import ProductEdit from './ProductEdit';
import { ProductContext } from '../../context/ProductContext';

const ProductList = () => {
  const {
    productList,
    setSelectedProduct,
    showProdEditForm,
    setShowProdEditForm
  } = useContext(ProductContext);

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

  const handleEditProduct = (product: any) => {
    console.log('edit: ', product);
    setSelectedProduct(product);
    setShowProdEditForm(true);
  };

  const handleDeleteProduct = (product: any) => {
    console.log('delete: ', product);
  };

  const handleSubmitProductEdit = (values: any) => {
    console.log('submit values: ', values);
    setShowProdEditForm(false);
  };

  return (
    <>
      {showProdEditForm && (
        <Layer
          style={{ backgroundColor: 'transparent' }}
          onEsc={() => setShowProdEditForm(false)}
          onClickOutside={() => setShowProdEditForm(false)}
        >
          <ProductEdit onSubmit={handleSubmitProductEdit} />
        </Layer>
      )}

      <ProductListContainer fill gap="large">
        <Box background="background" direction="row" gap="small" flex="shrink">
          <VerticalLine />
          <Box direction="row" gap="xsmall">
            <TitleSmallText>Product</TitleSmallText>
            <TitleBigText>List</TitleBigText>
          </Box>
        </Box>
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
                price: `${item.price} ${item.currency}`,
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
