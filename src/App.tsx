import React from 'react';
import { Box, Grommet } from 'grommet';
import { theme } from './theme';
import NavBar from './components/NavBar';
import ProductList from './modules/product/ProductList';
import { Route, Routes, useNavigate } from 'react-router-dom';
import Login from './modules/auth/Login';
import ProductAdd from './modules/product/ProductAdd';
import UserList from './modules/user/UserList';
import UserAdd from './modules/user/UserAdd';

function App() {
  let navigate = useNavigate();

  const handleOptionSelected = (option: any) => {
    console.log('Selected: ', option);
    switch (option) {
      case 'productList':
        navigate('/productlist');
        break;
      case 'productAdd':
        navigate('/productadd');
        break;
      case 'userList':
        navigate('/userlist');
        break;
      case 'userAdd':
        navigate('/useradd');
        break;
    }
  };

  return (
    <Grommet theme={theme} full>
      <Box fill direction="column">
        <NavBar onOptionSelected={handleOptionSelected} />

        <Box>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/productlist" element={<ProductList />} />
            <Route path="/productadd" element={<ProductAdd />} />
            <Route path="/userlist" element={<UserList />} />
            <Route path="/useradd" element={<UserAdd />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </Box>
      </Box>
    </Grommet>
  );
}

export default App;
