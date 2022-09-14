import { Box, Button, Form, FormField, Text, TextInput } from 'grommet';
import React, { useContext, useState } from 'react';
import { FormContainer } from './Register.styles';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { AppContext } from '../../context/AppContext';

const Register = () => {
  const [value, setValue] = useState({});

  const { setLoggedUser } = useContext(AppContext);

  const navigate = useNavigate();

  const handleSubmitRegister = (values: any) => {
    console.log('submit values: ', values);
    const authentication = getAuth();
    createUserWithEmailAndPassword(
      authentication,
      values.email,
      values.password
    )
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
        console.log('reg error: ', error.code);
        if (error.code === 'auth/weak-password') {
          toast.error('Weak Password');
        }
        if (error.code === 'auth/email-already-in-use') {
          toast.error('Email already in use');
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
          onSubmit={({ value }) => handleSubmitRegister(value)}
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
              <Button primary type="submit" label="Register"></Button>
            </Box>
          </Box>
        </Form>

        {/* <Form
        value={value}
        onReset={(event) => console.log(event)}
        onSubmit={({ value }) => handleSubmitRegister(value)}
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
              <TextInput name="password" placeholder="Password" />
            </FormField>
          </Box>

          <Box gap="xsmall">
            <Box direction="row" gap="small">
              <Box gap="xsmall" basis="50%">
                <Text>
                  <strong>First Name:</strong>
                </Text>
                <FormField
                  name="firstName"
                  required
                  validate={[
                    {
                      regexp: /^[a-z]/i,
                      message: 'first name, only letters'
                    },
                    (firstName) => {
                      if (firstName && firstName.length === 1)
                        return 'first name, must be >1 character';
                      return undefined;
                    }
                  ]}
                >
                  <TextInput name="firstName" placeholder="First Name" />
                </FormField>
              </Box>
              <Box gap="xsmall" basis="50%">
                <Text>
                  <strong>Last Name:</strong>
                </Text>
                <FormField
                  name="lastName"
                  required
                  validate={[
                    {
                      regexp: /^[a-z]/i,
                      message: 'last name, only letters'
                    },
                    (lastName) => {
                      if (lastName && lastName.length === 1)
                        return 'last name, must be >1 character';
                      return undefined;
                    }
                  ]}
                >
                  <TextInput name="lastName" placeholder="Last Name" />
                </FormField>
              </Box>
            </Box>
          </Box>

          <Box gap="xsmall">
            <Text>
              <strong>Phone Number:</strong>
            </Text>
            <FormField
              name="phoneNumber"
              validate={[
                {
                  regexp: /^[0-9]{8,11}$/,
                  message: 'phone number, should be a valid number'
                }
              ]}
            >
              <TextInput
                name="phoneNumber"
                placeholder="Enter a Phone number"
              />
            </FormField>
          </Box>

          <Box alignSelf="center" basis="50%" pad={{ top: 'medium' }}>
            <Button primary type="submit" label="Register"></Button>
          </Box>
        </Box>
      </Form> */}
      </FormContainer>
    </>
  );
};

export default Register;
