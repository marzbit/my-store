import styled from 'styled-components';
import { Avatar, Box, Button, Heading } from 'grommet';

export const HeaderText = styled(Heading)`
  font-size: 15px;
  line-height: 0px;
  font-weight: 700;
`;

export const OptionButton = styled(Button)`
  height: 40px;
  width: 100px;
  padding-left: 4px;
  padding-right: 4px;
  padding-top: 2px;
  padding-bottom: 2px;
`;

export const PictureBox = styled(Box)`
  border-radius: 10px;
  height: 240px;
  width: 240px;
`;

export const PictureAvatar = styled(Avatar)`
  border-radius: 10px;
  height: 240px;
  width: 240px;
`;
