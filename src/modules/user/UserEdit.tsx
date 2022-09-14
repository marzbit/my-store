import React, { useContext, useEffect, useState } from 'react';
import { Box, Button, Form, FormField, Select, Text, TextInput } from 'grommet';
import { OuterModalContainer } from './UserEdit.styles';
import { UserContext } from '../../context/UserContext';
import { FormClose } from 'grommet-icons';
import Header from '../../components/Header';
import { useNavigate } from 'react-router-dom';

const UserEdit = ({ onSubmit }: any) => {
  const { selectedUser, setShowEditForm } = useContext(UserContext);

  const navigate = useNavigate();

  useEffect(() => {
    let authToken = sessionStorage.getItem('Auth Token');

    if (authToken) {
      navigate('/useredit');
    }
    if (!authToken) {
      navigate('/login');
    }
  }, []);

  const initialValues = {
    userName: `${selectedUser.firstName} ${selectedUser.lastName}`,
    firstName: selectedUser.firstName,
    lastName: selectedUser.lastName,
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
        <Header firstText="User" secondText="Edit" />

        <Form
          value={value}
          onReset={(event) => console.log(event)}
          onSubmit={({ value }) => onSubmit(value)}
          onChange={(nextValue, { touched }) => {
            setValue(nextValue);
          }}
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
                      (lastName: any) => {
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
                <Box gap="xsmall" basis="50%">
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
              </Box>
            </Box>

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
