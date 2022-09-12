import React, { useContext } from 'react';
import { Box, Grid } from 'grommet';
import {
  TitleBigText,
  TitleSmallText,
  UserListContainer,
  VerticalLine
} from './UserList.styles';
import UserCard from './UserCard';
import { UserContext } from '../../context/UserContext';

function UserList() {
  const { userList } = useContext(UserContext);

  return (
    <>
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
