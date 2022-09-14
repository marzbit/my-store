// import axios from 'axios';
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
import Header from '../../components/Header';
import {
  FormContainer,
  PictureAvatar,
  PictureBox,
  ProdAddContainer
} from './ProductAdd.styles';
import Services from '../../api';

const ProductAdd = () => {
  const [value, setValue] = useState({});

  // const baseURL = 'http://localhost:5500/products';

  const handleSubmitProductAdd = (values: any) => {
    console.log('submit values: ', values);
    const newProduct = {
      name: values.name,
      description: values.description,
      category: values.category,
      price: values.price,
      picture: '//v2.grommet.io/assets/Wilderpeople_Ricky.jpg'
    };
    Services.ProductService.postProduct(newProduct)
      .then((response) => {
        console.log(response);
      })
      .catch((error) => console.log(error));

    // axios
    //   .post(baseURL, {
    //     name: values.name,
    //     description: values.description,
    //     category: values.category,
    //     price: values.price,
    //     picture: '//v2.grommet.io/assets/Wilderpeople_Ricky.jpg'
    //   })
    //   .then((response) => {
    //     console.log(response);
    //   });
  };

  return (
    <ProdAddContainer fill gap="large">
      <Header firstText="Product" secondText="Add" />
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
                  name="name"
                  required
                  validate={[
                    {
                      regexp: /^[a-z]/i,
                      message: 'name, only letters'
                    },
                    (name) => {
                      if (name && name.length === 1)
                        return 'name, must be >1 character';
                      return undefined;
                    }
                  ]}
                >
                  <TextInput name="name" placeholder="name" />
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
                <TextArea name="description" placeholder="Description" />
              </FormField>
            </Box>

            <Box gap="xsmall">
              <Box direction="row" gap="small">
                <Box gap="xsmall" basis="50%">
                  <Text>
                    <strong>Category:</strong>
                  </Text>
                  <FormField name="category">
                    <TextInput name="category" placeholder="Category" />
                  </FormField>
                </Box>
                <Box gap="xsmall" basis="50%">
                  {/* <Box> */}
                  <Text>
                    <strong>Price:</strong>
                  </Text>
                  {/* </Box> */}
                  {/* <Box> */}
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
                    <TextInput name="price" placeholder="Price" />
                  </FormField>
                  {/* </Box> */}
                </Box>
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
