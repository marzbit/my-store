import styled from 'styled-components';
import { Avatar, Box, Button, Heading } from 'grommet';

export const HeaderText = styled(Heading)`
  font-size: 15px;
  line-height: 0px;
  font-weight: 700;
`;

export const LittleButton = styled(Button)`
  height: 40px;
  width: 40px;
  padding-left: 7px;
  padding-right: 0px;
  padding-top: 7px;
  padding-bottom: 0px;
`;

export const PictureBox = styled(Box)`
  border-radius: 10px;
  height: 180px;
  width: 210px;
`;

export const PictureAvatar = styled(Avatar)`
  border-radius: 10px;
  height: 180px;
  width: 210px;
`;
