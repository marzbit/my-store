import { Grid } from 'grommet';
import React from 'react';
import ProductCard from './ProductCard';
import { ProductListContainer } from './ProductList.styles';
import products from './products.json';

const ProductList = () => {
  return (
    <ProductListContainer fill gap="medium" basis="full">
      <Grid
        rows="medium"
        columns={{ count: 3, size: 'auto' }}
        gap="large"
        alignSelf="stretch"
      >
        {products.map((item, idx) => (
          <ProductCard product={item} key={idx} />
        ))}
      </Grid>
    </ProductListContainer>
  );
};

export default ProductList;
