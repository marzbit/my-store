import React, { useContext } from 'react';
import { Box, Card, CardBody, CardFooter, CardHeader, Text } from 'grommet';
import { FormEdit, FormTrash } from 'grommet-icons';
import {
  HeaderText,
  PictureBox,
  PictureAvatar,
  LittleButton
} from './UserCard.styles';
import { UserContext } from '../../context/UserContext';

const UserCard = ({ user }: any) => {
  const { setSelectedUser, setShowEditForm } = useContext(UserContext);

  const handleUserEdit = (user: any) => {
    console.log('userEdit: ', user);
    setSelectedUser(user);
    setShowEditForm(true);
  };

  const handleUserDelete = (currentUser: any) => {
    console.log('userDelete');
    setSelectedUser(currentUser);
  };

  return (
    <Card height="340px" width="220px" background="#F8F8F8">
      <CardHeader pad="10px">
        <PictureBox round>
          <PictureAvatar src={user.avatar} />
        </PictureBox>
      </CardHeader>
      <CardBody pad="small">
        <Box direction="column" alignSelf="start" gap="small">
          <HeaderText color="brand">
            {user.firstName} {user.lastName}
          </HeaderText>
          <Box direction="row" gap="medium">
            <Text size="xsmall">
              <strong>Role:</strong> {user.role}
            </Text>
            <Text size="xsmall">
              <strong>Phone:</strong> {user.phoneNumber}
            </Text>
          </Box>
          <Text size="xsmall">
            <strong>Email:</strong> {user.email}
          </Text>
        </Box>
      </CardBody>
      <CardFooter
        pad={{ bottom: '10px', horizontal: 'small' }}
        alignSelf="center"
      >
        <Box direction="row">
          <Box pad={{ right: 'small' }}>
            <LittleButton
              primary
              color="brand"
              onClick={() => handleUserEdit(user)}
            >
              <FormEdit color="white" />
            </LittleButton>
          </Box>
          <LittleButton
            primary
            color="secBrand"
            onClick={() => handleUserDelete(user)}
          >
            <FormTrash color="white" />
          </LittleButton>
        </Box>
      </CardFooter>
    </Card>
  );
};

export default UserCard;
