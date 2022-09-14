import { Box, Button, Form, FormField, Text, TextInput } from 'grommet';
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormContainer } from './SignIn.styles';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { AppContext } from '../../context/AppContext';

const SignIn = () => {
  const [value, setValue] = useState({});

  const { setLoggedUser } = useContext(AppContext);

  const navigate = useNavigate();

  const handleSubmitSignIn = (values: any) => {
    console.log('submit values: ', values);
    const authentication = getAuth();
    signInWithEmailAndPassword(authentication, values.email, values.password)
      .then((response: any) => {
        setLoggedUser({
          email: values.email,
          role: 'User',
          avatar:
            '//s.gravatar.com/avatar/b7fb138d53ba0f573212ccce38a7c43b?s=80'
        });
        navigate('/productlist');
        sessionStorage.setItem(
          'Auth Token',
          response._tokenResponse.refreshToken
        );
      })
      .catch((error) => {
        console.log('error: ', error);
        console.log('error.code: ', error.code);
        if (error.code === 'auth/wrong-password') {
          toast.error('Wrong Password');
        }
        if (error.code === 'auth/user-not-found') {
          toast.error('Wrong Email');
        }
      });
  };

  return (
    <>
      <ToastContainer />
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
                required
                validate={[
                  {
                    regexp: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                    message: 'email, should be valid'
                  }
                ]}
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
                required
                validate={[
                  (password: any) => {
                    if (password && password.length === 1)
                      return 'password, must be >1 character';
                    return undefined;
                  }
                ]}
              >
                <TextInput
                  type="password"
                  name="password"
                  placeholder="Password"
                />
              </FormField>
            </Box>

            <Box alignSelf="center" basis="50%" pad={{ top: 'medium' }}>
              <Button primary type="submit" label="Sign In"></Button>
            </Box>
          </Box>
        </Form>
      </FormContainer>
    </>
  );
};

export default SignIn;
