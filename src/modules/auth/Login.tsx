import { Box, Image, Tab, Tabs } from 'grommet';
import React, { useState } from 'react';
import { LoginContainer, TabContainer } from './Login.styles';
import Register from './Register';
import SignIn from './SignIn';

function Login() {
  const [index, setIndex] = useState(0);
  const onActive = (nextIndex: number) => setIndex(nextIndex);

  return (
    <LoginContainer fill gap="large">
      <Box>
        <Image src="myStore_logo_dark.svg" height="60px" />
      </Box>
      <TabContainer elevation="medium" fill>
        <Tabs activeIndex={index} onActive={onActive} flex="grow" margin="none">
          <Tab title="Sign In">
            <SignIn />
          </Tab>
          <Tab title="Register">
            <Register />
          </Tab>
        </Tabs>
      </TabContainer>
    </LoginContainer>
  );
}

export default Login;
