import { grommet } from 'grommet';
import { deepMerge } from 'grommet/utils';

export const theme = deepMerge(grommet, {
  global: {
    colors: {
      brand: '#fa8703',
      white: '#ffffff',
      background: '#ffffff'
    },
    font: {
      family: 'Montserrat',
      style: 'normal',
      size: '18px',
      height: '20px'
    }
  }
});
