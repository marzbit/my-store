// import axios from 'axios';
import React, { useContext, useState } from 'react';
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
import { FormClose } from 'grommet-icons';
import {
  OuterModalContainer,
  PictureAvatar,
  PictureBox
} from './ProductEdit.styles';
import { ProductContext } from '../../context/ProductContext';
import Header from '../../components/Header';
import Services from '../../api';

const ProductEdit = () => {
  const { selectedProduct, setShowProdEditForm } = useContext(ProductContext);

  const initialValues = {
    name: selectedProduct.name,
    description: selectedProduct.description,
    category: selectedProduct.category,
    price: selectedProduct.price
  };

  const [value, setValue] = useState(initialValues);

  // const baseURL = 'http://localhost:5500/products';

  const handleSubmitProductEdit = (values: any) => {
    console.log('submit edit values: ', values);
    const productEdited = {
      name: values.name,
      description: values.description,
      category: values.category,
      price: values.price,
      picture: '//v2.grommet.io/assets/Wilderpeople_Ricky.jpg'
    };

    Services.ProductService.putProduct(selectedProduct._id, productEdited)
      .then((response) => {
        console.log(response);
      })
      .catch((error) => console.log(error));

    setShowProdEditForm(false);

    // axios
    //   .put(`${baseURL}/${selectedProduct._id}`, {
    //     name: values.name,
    //     description: values.description,
    //     category: values.category,
    //     price: values.price,
    //     picture: '//v2.grommet.io/assets/Wilderpeople_Ricky.jpg'
    //   })
    //   .then((response) => {
    //     console.log(response);
    //     setShowProdEditForm(false);
    //   });
  };

  return (
    <OuterModalContainer elevation="large">
      <Box pad={{ bottom: 'xsmall' }} alignSelf="end">
        <Button onClick={() => setShowProdEditForm(false)}>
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
        // border={{ color: 'brand', size: 'xsmall' }}
      >
        <Header firstText="Product" secondText="Edit" />

        <Form
          value={value}
          onReset={(event) => console.log(event)}
          onSubmit={({ value }) => handleSubmitProductEdit(value)}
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
                  <TextInput name="name" placeholder="Name" />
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
                  <PictureAvatar src={selectedProduct.picture} />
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

            <Box direction="row" fill gap="large" pad="small">
              <Box alignSelf="center" basis="50%" pad={{ left: 'large' }}>
                <Button primary type="submit" label="Save"></Button>
              </Box>
              <Box alignSelf="center" basis="50%" pad={{ right: 'large' }}>
                <Button
                  label="Cancel"
                  onClick={() => setShowProdEditForm(false)}
                ></Button>
              </Box>
            </Box>
          </Box>
        </Form>
      </Box>
    </OuterModalContainer>
  );
};
export default ProductEdit;
