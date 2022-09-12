import { Box, Text } from 'grommet';
import styled from 'styled-components';

export const UserListContainer = styled(Box)`
  padding-left: 4%;
  padding-right: 4%;
  padding-top: 2%;
  padding-bottom: 3%;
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
