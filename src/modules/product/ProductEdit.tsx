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

const ProductEdit = ({ onSubmit }: any) => {
  const { selectedProduct, setShowProdEditForm } = useContext(ProductContext);

  const initialValues = {
    productName: selectedProduct.name,
    description: selectedProduct.description,
    price: selectedProduct.price
  };

  const [value, setValue] = useState(initialValues);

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
          onSubmit={({ value }) => onSubmit(value)}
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
