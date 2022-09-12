import { Avatar, Box } from 'grommet';
import styled from 'styled-components';

export const OuterModalContainer = styled(Box)`
  background: #f8f8f8;
  padding: 20px;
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
