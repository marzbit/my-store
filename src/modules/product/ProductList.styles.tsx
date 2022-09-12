import styled from 'styled-components';
import { Avatar, Box, Button } from 'grommet';

export const ProductListContainer = styled(Box)`
  padding-left: 4%;
  padding-right: 4%;
  padding-top: 2%;
  padding-bottom: 3%;
`;

export const PictureBox = styled(Box)`
  border-radius: 10px;
  padding-left: 3px;
  padding-right: 3px;
  padding-top: 3px;
  padding-bottom: 3px;
  height: 70px;
  width: 70px;
  background-color: #cbd2e9;
`;

export const PictureAvatar = styled(Avatar)`
  border-radius: 8px;
  height: 70px;
  width: 70px;
`;

export const LittleButton = styled(Button)`
  height: 40px;
  width: 40px;
  padding-left: 7px;
  padding-right: 0px;
  padding-top: 7px;
  padding-bottom: 0px;
`;
