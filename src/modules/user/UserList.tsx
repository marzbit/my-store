import React, { useContext } from 'react';
import { Box, Grid, Layer } from 'grommet';
import {
  TitleBigText,
  TitleSmallText,
  UserListContainer,
  VerticalLine
} from './UserList.styles';
import UserCard from './UserCard';
import UserEdit from './UserEdit';
import { UserContext } from '../../context/UserContext';

function UserList() {
  const { userList, showEditForm, setShowEditForm } = useContext(UserContext);

  const handleSubmitUserEdit = (values: any) => {};

  return (
    <>
      {showEditForm && (
        <Layer
          style={{ backgroundColor: 'transparent' }}
          onEsc={() => setShowEditForm(false)}
          onClickOutside={() => setShowEditForm(false)}
        >
          <UserEdit onSubmit={handleSubmitUserEdit} />
        </Layer>
      )}
      <UserListContainer fill gap="large">
        <Box background="background" direction="row" gap="small" flex="shrink">
          <VerticalLine />
          <Box direction="row" gap="xsmall">
            <TitleSmallText>User</TitleSmallText>
            <TitleBigText>List</TitleBigText>
          </Box>
        </Box>
        <Box
          pad={{
            top: 'medium'
          }}
          fill
          basis="full"
          alignSelf="center"
        >
          <Grid
            rows="medium"
            columns={{ count: 4, size: 'auto' }}
            gap="large"
            alignSelf="stretch"
          >
            {userList.map((item, idx) => (
              <UserCard user={item} key={idx} />
            ))}
          </Grid>
        </Box>
      </UserListContainer>
    </>
  );
}

export default UserList;
