import React, { useContext, useEffect } from 'react';
import { Box, Grid, Layer } from 'grommet';
import { UserListContainer } from './UserList.styles';
import UserCard from './UserCard';
import UserEdit from './UserEdit';
import { UserContext } from '../../context/UserContext';
import Header from '../../components/Header';
import { useNavigate } from 'react-router-dom';

function UserList() {
  const { userList, showEditForm, setShowEditForm } = useContext(UserContext);

  const navigate = useNavigate();

  useEffect(() => {
    let authToken = sessionStorage.getItem('Auth Token');

    if (authToken) {
      navigate('/userlist');
    }
    if (!authToken) {
      navigate('/login');
    }
  }, []);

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
        <Header firstText="User" secondText="List" />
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
