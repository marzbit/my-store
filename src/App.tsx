import React from 'react';
import { Box, Grommet } from 'grommet';
import { theme } from './theme';
import NavBar from './components/NavBar';
import ProductList from './modules/product/ProductList';
import { Route, Routes } from 'react-router-dom';
import Login from './modules/auth/Login';
import ProductAdd from './modules/product/ProductAdd';

function App() {
  const user = {
    id: '12345',
    firstName: 'John',
    lastName: 'Dole',
    title: 'CEO',
    avatar: '//s.gravatar.com/avatar/b7fb138d53ba0f573212ccce38a7c43b?s=80'
  };

  const handleOptionSelected = (option: any) => {
    console.log('Selected: ', option);
  };
  return (
    <Grommet theme={theme} full>
      <Box fill direction="column">
        <NavBar loggedUser={user} onOptionSelected={handleOptionSelected} />
        <Box>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/productlist" element={<ProductList />} />
            <Route path="/productadd" element={<ProductAdd />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </Box>
      </Box>
    </Grommet>
  );
}

export default App;
