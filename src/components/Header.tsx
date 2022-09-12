import { Box } from 'grommet';
import React from 'react';
import { TitleBigText, TitleSmallText, VerticalLine } from './Header.styles';

const Header = ({ firstText, secondText }: any) => {
  return (
    <Box background="background" direction="row" gap="small" flex="shrink">
      <VerticalLine />
      <Box direction="row" gap="xsmall">
        <TitleSmallText>{firstText}</TitleSmallText>
        <TitleBigText>{secondText}</TitleBigText>
      </Box>
    </Box>
  );
};

export default Header;
