import React from 'react';
import { Box, DataTable, Text } from 'grommet';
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
import products from './products.json';

const ProductList = () => {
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
      property: 'color',
      header: (
        <Text>
          <strong>Color</strong>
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
  };

  const handleDeleteProduct = (product: any) => {
    console.log('delete: ', product);
  };

  return (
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
        border={{ color: 'brand', size: 'xsmall' }}
      >
        <DataTable
          columns={headerColumns}
          data={products.map((item, idx) => {
            return {
              picture: (
                <PictureBox>
                  <PictureAvatar src={item.picture} />
                </PictureBox>
              ),
              name: item.name,
              description: item.description,
              color: item.color,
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
  );
};

export default ProductList;
