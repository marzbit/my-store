import React, { useEffect } from 'react';
import { Box, Grommet } from 'grommet';
import { theme } from './theme';
import NavBar from './components/NavBar';
import ProductList from './modules/product/ProductList';
import { Route, Routes, useNavigate } from 'react-router-dom';
import Login from './modules/auth/Login';
import ProductAdd from './modules/product/ProductAdd';
import UserList from './modules/user/UserList';
import UserAdd from './modules/user/UserAdd';
import { app } from './firebase-config';

function App() {
  const iniFirebase = app;

  let navigate = useNavigate();

  useEffect(() => {
    let authToken = sessionStorage.getItem('Auth Token');

    if (authToken) {
      navigate('/productlist');
    }
  }, []);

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
        {/* <NavBar onOptionSelected={handleOptionSelected} /> */}

        <Box>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route
              path="/productlist"
              element={
                <>
                  <NavBar onOptionSelected={handleOptionSelected} />
                  <ProductList />
                </>
              }
            />
            <Route
              path="/productadd"
              element={
                <>
                  <NavBar onOptionSelected={handleOptionSelected} />
                  <ProductAdd />
                </>
              }
            />
            <Route
              path="/userlist"
              element={
                <>
                  <NavBar onOptionSelected={handleOptionSelected} />
                  <UserList />
                </>
              }
            />
            <Route
              path="/useradd"
              element={
                <>
                  <NavBar onOptionSelected={handleOptionSelected} />
                  <UserAdd />
                </>
              }
            />
            <Route path="/login" element={<Login />} />
          </Routes>
        </Box>
      </Box>
    </Grommet>
  );
}

export default App;
