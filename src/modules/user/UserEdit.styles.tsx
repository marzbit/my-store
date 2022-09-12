import { Box, Text } from 'grommet';
import styled from 'styled-components';

export const OuterModalContainer = styled(Box)`
  background: #f8f8f8;
  padding: 20px;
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
