import { Box, Button, Form, FormField, Text, TextInput } from 'grommet';
import React, { useState } from 'react';
import { FormContainer } from './Register.styles';

const Register = () => {
  const [value, setValue] = useState({});

  const handleSubmitRegister = (values: any) => {
    console.log('submit values: ', values);
  };

  return (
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
      </Form>
    </FormContainer>
  );
};

export default Register;
