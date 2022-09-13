import { Anchor, Box, DropButton, Header, Image, Nav, Text } from 'grommet';
import { Down } from 'grommet-icons';
import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import {
  AvatarContainer,
  ButtonBox,
  ButtonLarge,
  MainText,
  OptionText
} from './NavBar.styles';

const NavBar = ({ onOptionSelected }: any) => {
  const { loggedUser } = useContext(AppContext);

  const [btnProductsSelected, setBtnProductsSelected] = useState(true);
  const [btnUsersSelected, setBtnUsersSelected] = useState(false);

  const [btnProductsColor, setBtnProductsColor] = useState('');
  const [btnUsersColor, setBtnUsersColor] = useState('');

  useEffect(() => {
    if (btnProductsSelected) {
      setBtnProductsColor('#666666');
      setBtnUsersColor('');
    } else if (btnUsersSelected) {
      setBtnProductsColor('');
      setBtnUsersColor('#666666');
    }
  }, [btnProductsSelected, btnUsersSelected]);

  const menuItems = () => {
    if (btnProductsSelected) {
      return (
        <Box
          height="30px"
          flex={false}
          background="secBrand"
          pad={{ top: '6px', left: '180px' }}
        >
          <Box direction="row" gap="large">
            <Anchor
              label={<OptionText>Product List</OptionText>}
              weight="normal"
              onClick={() => onOptionSelected('productList')}
            />
            <Anchor
              label={<OptionText>Product Add</OptionText>}
              weight="normal"
              onClick={() => onOptionSelected('productAdd')}
            />
          </Box>
        </Box>
      );
    } else if (btnUsersSelected) {
      return (
        <Box
          height="30px"
          flex={false}
          background="secBrand"
          pad={{ top: '6px', left: '300px' }}
        >
          <Box direction="row" gap="large">
            <Anchor
              label={<OptionText>User List</OptionText>}
              weight="normal"
              onClick={() => onOptionSelected('userList')}
            />
            <Anchor
              label={<OptionText>User Add</OptionText>}
              weight="normal"
              onClick={() => onOptionSelected('userAdd')}
            />
          </Box>
        </Box>
      );
    }
  };

  const sessionMenu = () => {
    return (
      <Box
        pad={{ horizontal: 'medium', vertical: 'small' }}
        background="secBrand"
        gap="small"
      >
        <Anchor
          label={<OptionText>SignIn</OptionText>}
          weight="normal"
          onClick={() => handleSession('signIn')}
        />
        <Anchor
          label={<OptionText>SignOut</OptionText>}
          weight="normal"
          onClick={() => handleSession('signOut')}
        />
      </Box>
    );
  };

  const handleButtonPressed = (button: any) => {
    if (button === 'products') {
      setBtnProductsSelected(true);
      setBtnUsersSelected(false);
      onOptionSelected('productList');
    } else if (button === 'users') {
      setBtnUsersSelected(true);
      setBtnProductsSelected(false);
      onOptionSelected('userList');
    }
  };

  const navigate = useNavigate();

  const handleSession = (option: any) => {
    if (option === 'signIn') {
      navigate('/login');
    }
  };

  return (
    <Box gap="none">
      <Header background="brand" pad="none" height="55px">
        <Box direction="row" align="center" gap="large" pad={{ left: 'large' }}>
          <Anchor color="white" href="/">
            <Image src="myStore_logo.svg" fit="cover" height="43px" />
          </Anchor>
          <Box direction="row" gap="none">
            <ButtonLarge
              hoverIndicator={{
                color: '#FFFFFF',
                opacity: 'weak'
              }}
              plain={true}
              style={{ background: `${btnProductsColor}` }}
              onClick={() => handleButtonPressed('products')}
            >
              <ButtonBox alignSelf="center">
                <MainText>Products</MainText>
              </ButtonBox>
            </ButtonLarge>
            <ButtonLarge
              hoverIndicator={{
                color: '#FFFFFF',
                opacity: 'weak'
              }}
              plain={true}
              style={{ background: `${btnUsersColor}` }}
              onClick={() => handleButtonPressed('users')}
            >
              <ButtonBox alignSelf="center">
                <MainText>Users</MainText>
              </ButtonBox>
            </ButtonLarge>
          </Box>
        </Box>
        <Nav>
          <Box direction="row">
            <Box direction="row" align="center" gap="small">
              <AvatarContainer src={loggedUser.avatar} />
              <Box direction="column" align="start">
                <Text size="15px">
                  {loggedUser.firstName} {loggedUser.lastName}
                </Text>
                <Text size="12px" weight="bold">
                  {loggedUser.role}
                </Text>
              </Box>
            </Box>
            <DropButton
              dropProps={{ align: { top: 'bottom' } }}
              dropContent={sessionMenu()}
            >
              <Box pad={{ left: 'medium', right: 'large' }} align="center">
                <Down size="15px" color="white" />
              </Box>
            </DropButton>
          </Box>
        </Nav>
      </Header>
      {menuItems()}
    </Box>
  );
};

export default NavBar;
