import {
  Box,
  Button,
  FileInput,
  Form,
  FormField,
  Text,
  TextArea,
  TextInput
} from 'grommet';
import React, { useState } from 'react';
import {
  FormContainer,
  PictureAvatar,
  PictureBox,
  ProdAddContainer,
  TitleBigText,
  TitleSmallText,
  VerticalLine
} from './ProductAdd.styles';

const ProductAdd = () => {
  const [value, setValue] = useState({});

  const handleSubmitProductAdd = (values: any) => {
    console.log('submit values: ', values);
  };

  return (
    <ProdAddContainer fill gap="large">
      <Box background="background" direction="row" gap="small" flex="shrink">
        <VerticalLine />
        <Box direction="row" gap="xsmall">
          <TitleSmallText>Product</TitleSmallText>
          <TitleBigText>Add</TitleBigText>
        </Box>
      </Box>
      <FormContainer elevation="medium" fill>
        <Form
          value={value}
          onReset={(event) => console.log(event)}
          onSubmit={({ value }) => handleSubmitProductAdd(value)}
          onChange={(nextValue, { touched }) => {
            setValue(nextValue);
          }}
        >
          <Box>
            <Box gap="xsmall">
              <Box>
                <Text>
                  <strong>Product Name:</strong>
                </Text>
              </Box>
              <Box>
                <FormField
                  name="productName"
                  required
                  validate={[
                    {
                      regexp: /^[a-z]/i,
                      message: 'name, only letters'
                    },
                    (productName) => {
                      if (productName && productName.length === 1)
                        return 'name, must be >1 character';
                      return undefined;
                    }
                  ]}
                >
                  <TextInput name="productName" placeholder="name" />
                </FormField>
              </Box>
            </Box>
            <Box gap="xsmall">
              <Text>
                <strong>Description:</strong>
              </Text>
              <FormField
                name="description"
                validate={[
                  {
                    regexp: /^[a-z]/i,
                    message: 'description, only letters'
                  },
                  (description) => {
                    if (description && description.length === 1)
                      return 'description, must be >1 character';
                    return undefined;
                  }
                ]}
              >
                <TextArea name="description" placeholder="description" />
              </FormField>
            </Box>

            <Box gap="xsmall">
              <Box>
                <Text>
                  <strong>Price:</strong>
                </Text>
              </Box>
              <Box>
                <FormField
                  name="price"
                  required
                  validate={[
                    {
                      regexp: /^[0-9]{1,11}$/,
                      message: 'price, only numbers'
                    }
                  ]}
                >
                  <TextInput name="price" placeholder="price" />
                </FormField>
              </Box>
            </Box>

            <Box gap="xsmall" direction="row">
              <Box>
                <Text>
                  <strong>Picture:</strong>
                </Text>
                <PictureBox>
                  <PictureAvatar src="" />
                </PictureBox>
              </Box>
              <Box alignSelf="center">
                <FormField name="picture">
                  <FileInput
                    name="picture"
                    messages={{
                      browse: 'Select',
                      dropPrompt: 'Drop or'
                    }}
                    onChange={(event: any, { files }: any) => {
                      const fileList = files;
                      for (let i = 0; i < fileList.length; i += 1) {
                        const file = fileList[i];
                        console.log(file.name);
                      }
                    }}
                  />
                </FormField>
              </Box>
            </Box>

            <Box alignSelf="center" basis="50%" pad={{ top: 'medium' }}>
              <Button primary type="submit" label="Save"></Button>
            </Box>
          </Box>
        </Form>
      </FormContainer>
    </ProdAddContainer>
  );
};

export default ProductAdd;
