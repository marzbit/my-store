import { Avatar, Box, Text } from 'grommet';
import styled from 'styled-components';

export const ProdAddContainer = styled(Box)`
  padding-left: 20%;
  padding-right: 20%;
  padding-top: 2%;
  padding-bottom: 2%;
`;

export const FormContainer = styled(Box)`
  background: #f8f8f8;
  padding-left: 90px;
  padding-right: 90px;
  padding-top: 20px;
  padding-bottom: 20px;
`;

export const PictureBox = styled(Box)`
  border-radius: 10px;
  padding-left: 3px;
  padding-right: 3px;
  padding-top: 3px;
  padding-bottom: 3px;
  height: 150px;
  width: 150px;
  background-color: #cbd2e9;
`;

export const PictureAvatar = styled(Avatar)`
  border-radius: 8px;
  height: 150px;
  width: 150px;
`;

export const VerticalLine = styled.div`
  border-left: 3px solid #2d2d2d;
  height: 40px;
`;

export const TitleSmallText = styled(Text)`
  font-size: 20px;
  line-height: 0px;
  padding-top: 10px;
  padding-bottom: 0px;
  color: #000000;
`;

export const TitleBigText = styled(Text)`
  font-size: 25px;
  line-height: 0px;
  font-weight: 700;
  padding-top: 10px;
  padding-bottom: 0px;
  color: #000000;
`;
