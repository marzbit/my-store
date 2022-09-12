import { Box, Button, Form, FormField, Select, Text, TextInput } from 'grommet';
import React, { useState } from 'react';
import {
  FormContainer,
  UserAddContainer,
  TitleBigText,
  TitleSmallText,
  VerticalLine
} from './UserAdd.styles';

const UserAdd = () => {
  const [value, setValue] = useState({});

  const userRoles = ['User', 'Admin'];

  const handleSubmitUserAdd = (values: any) => {
    console.log('submit values: ', values);
  };

  return (
    <UserAddContainer fill gap="large">
      <Box background="background" direction="row" gap="small" flex="shrink">
        <VerticalLine />
        <Box direction="row" gap="xsmall">
          <TitleSmallText>User</TitleSmallText>
          <TitleBigText>Add</TitleBigText>
        </Box>
      </Box>
      <FormContainer elevation="medium" fill>
        <Form
          value={value}
          onReset={(event) => console.log(event)}
          onSubmit={({ value }) => handleSubmitUserAdd(value)}
          onChange={(nextValue, { touched }) => {
            setValue(nextValue);
          }}
          messages={{ required: 'dato requerido' }}
        >
          <Box>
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
              <Box direction="row" gap="small">
                <Box gap="xsmall" basis="50%">
                  <Text>
                    <strong>Title:</strong>
                  </Text>
                  <FormField
                    name="title"
                    required
                    validate={[
                      {
                        regexp: /^[a-z]/i,
                        message: 'title, only letters'
                      },
                      (title) => {
                        if (title && title.length === 1)
                          return 'title, must be >1 character';
                        return undefined;
                      }
                    ]}
                  >
                    <TextInput name="title" placeholder="Title" />
                  </FormField>
                </Box>
                <Box gap="xsmall" basis="50%">
                  <Text>
                    <strong>Role:</strong>
                  </Text>
                  <FormField name="role" required>
                    <Select
                      name="role"
                      placeholder="Ninguno"
                      options={userRoles}
                    />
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
                required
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
                <TextInput name="email" placeholder="Enter an email" />
              </FormField>
            </Box>

            <Box alignSelf="center" basis="50%" pad={{ top: 'medium' }}>
              <Button primary type="submit" label="Save"></Button>
            </Box>
          </Box>
        </Form>
      </FormContainer>
    </UserAddContainer>
  );
};

export default UserAdd;
