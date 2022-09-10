import { Box } from 'grommet';
import React from 'react';
import products from './products.json';

const ProductList = () => {
  return (
    <Box>
      <ul>
        {products.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </Box>
  );
};

export default ProductList;
