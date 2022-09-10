import React from 'react';
import { Box, Grommet } from 'grommet';
import { theme } from './theme';
import NavBar from './components/NavBar';
import ProductList from './modules/product/ProductList';
import { Route, Routes } from 'react-router-dom';
import Login from './modules/auth/Login';

function App() {
  return (
    <Grommet theme={theme} full>
      <Box fill direction="column">
        <NavBar />
        <Box>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </Box>
      </Box>
    </Grommet>
  );
}

export default App;
