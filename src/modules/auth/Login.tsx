import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Form,
  FormField,
  Heading,
  TextInput
} from 'grommet';
import React, { useState } from 'react';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const loginUser = () => {
    console.log('logged');
  };

  return (
    <Box fill pad="large">
      <Card pad="small" background="white" alignSelf="center">
        <CardHeader>
          <Heading size="small">Login</Heading>
        </CardHeader>
        <CardBody>
          <Form>
            <FormField>
              <TextInput
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </FormField>
            <FormField>
              <TextInput
                placeholder="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </FormField>
            <Box direction="row">
              <Button primary label="Login" onClick={loginUser} />
            </Box>
          </Form>
        </CardBody>
      </Card>
    </Box>
  );
}

export default Login;
