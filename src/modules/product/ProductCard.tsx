import { Box, Card, CardBody, CardFooter, CardHeader, Text } from 'grommet';
import React from 'react';
import {
  HeaderText,
  OptionButton,
  PictureAvatar,
  PictureBox
} from './ProductCard.styles';

const ProductCard = ({ product }: any) => {
  const handleProductEdit = (prod: any) => {
    console.log(prod);
  };

  return (
    <Card height="420px" width="240px" background="white">
      <CardHeader pad="none">
        <PictureBox round elevation="small">
          <PictureAvatar src={product.picture} />
        </PictureBox>
      </CardHeader>
      <CardBody pad="small">
        <Box direction="column" alignSelf="start">
          <HeaderText color="brand">{product.name}</HeaderText>
          <Text>{product.description}</Text>
          <Text>Brand: {product.brand}</Text>
          <Text>Price: {product.price}</Text>
        </Box>
      </CardBody>
      <CardFooter
        pad={{ bottom: '10px', horizontal: 'small' }}
        alignSelf="center"
      >
        <OptionButton
          primary
          color="brand"
          onClick={() => handleProductEdit(product)}
        >
          <Box
            pad={{
              top: 'small',
              bottom: 'small',
              left: 'small',
              right: 'small'
            }}
            direction="row"
            align="center"
            gap="small"
            height="35px"
          >
            <Text color="white" size="small" alignSelf="center">
              Edit
            </Text>
          </Box>
        </OptionButton>
        <OptionButton
          primary
          color="red"
          onClick={() => handleProductEdit(product)}
        >
          <Box
            pad={{
              top: 'small',
              bottom: 'small',
              left: 'small',
              right: 'small'
            }}
            direction="row"
            align="center"
            gap="small"
            height="35px"
          >
            <Text color="white" size="small" alignSelf="center">
              Delete
            </Text>
          </Box>
        </OptionButton>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
