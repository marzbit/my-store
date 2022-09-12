import React, { useContext, useState } from 'react';
import { Box, Button, Form, FormField, Select, Text, TextInput } from 'grommet';
import {
  OuterModalContainer,
  TitleBigText,
  TitleSmallText,
  VerticalLine
} from './UserEdit.styles';
import { UserContext } from '../../context/UserContext';
import { FormClose } from 'grommet-icons';

const UserEdit = ({ onSubmit }: any) => {
  const { selectedUser, setShowEditForm } = useContext(UserContext);

  const initialValues = {
    userName: `${selectedUser.firstName} ${selectedUser.lastName}`,
    firstName: selectedUser.firstName,
    lastName: selectedUser.lastName,
    title: selectedUser.title,
    role: selectedUser.role,
    phoneNumber: selectedUser.phoneNumber,
    email: selectedUser.email
  };

  const userRoles = ['User', 'Admin'];

  const [value, setValue] = useState(initialValues);

  return (
    <OuterModalContainer elevation="large">
      <Box pad={{ bottom: 'xsmall' }} alignSelf="end">
        <Button onClick={() => setShowEditForm(false)}>
          <FormClose />
        </Button>
      </Box>
      <Box
        fill
        pad="medium"
        background="white"
        alignSelf="center"
        elevation="small"
        gap="large"
      >
        <Box background="background" direction="row" gap="small" flex="shrink">
          <VerticalLine />
          <Box direction="row" gap="xsmall">
            <TitleSmallText>User</TitleSmallText>
            <TitleBigText>Edit</TitleBigText>
          </Box>
        </Box>
        <Form
          value={value}
          onReset={(event) => console.log(event)}
          onSubmit={({ value }) => onSubmit(value)}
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

            <Box direction="row" fill gap="large" pad="small">
              <Box alignSelf="center" basis="50%" pad={{ left: 'large' }}>
                <Button primary type="submit" label="Save"></Button>
              </Box>
              <Box alignSelf="center" basis="50%" pad={{ right: 'large' }}>
                <Button
                  label="Cancel"
                  onClick={() => setShowEditForm(false)}
                ></Button>
              </Box>
            </Box>
          </Box>
        </Form>
      </Box>
    </OuterModalContainer>
  );
};

export default UserEdit;
