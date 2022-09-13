import { Box, Button, Form, FormField, Text, TextInput } from 'grommet';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormContainer } from './SignIn.styles';

const SignIn = () => {
  const [value, setValue] = useState({});

  const navigate = useNavigate();

  const handleSubmitSignIn = (values: any) => {
    navigate('/productlist');
    console.log('submit values: ', values);
  };

  return (
    <FormContainer elevation="small" fill>
      <Form
        value={value}
        onReset={(event) => console.log(event)}
        onSubmit={({ value }) => handleSubmitSignIn(value)}
        onChange={(nextValue, { touched }) => {
          setValue(nextValue);
        }}
      >
        <Box>
          <Box gap="xsmall">
            <Text>
              <strong>Email:</strong>
            </Text>
            <FormField
              name="email"
              // required
              // validate={[
              //   {
              //     regexp: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
              //     message: 'email, should be valid'
              //   }
              // ]}
            >
              <TextInput name="email" placeholder="Email" />
            </FormField>
          </Box>

          <Box gap="xsmall">
            <Text>
              <strong>Password:</strong>
            </Text>
            <FormField
              name="password"
              // required
              // validate={[
              //   (password: any) => {
              //     if (password && password.length === 1)
              //       return 'password, must be >1 character';
              //     return undefined;
              //   }
              // ]}
            >
              <TextInput name="password" placeholder="Password" />
            </FormField>
          </Box>

          <Box alignSelf="center" basis="50%" pad={{ top: 'medium' }}>
            <Button primary type="submit" label="Sign In"></Button>
          </Box>
        </Box>
      </Form>
    </FormContainer>
  );
};

export default SignIn;
