import { grommet } from 'grommet';
import { deepMerge } from 'grommet/utils';

export const theme = deepMerge(grommet, {
  global: {
    colors: {
      brand: '#2D2D2D',
      white: '#FFFFFF',
      black: '#000000',
      secBrand: '#666666',
      background: '#FFFFFF',
      secBg: '#F8F8F8',

      'background-contrast': '#0000000A',
      'text-strong': '#000000',
      'text-weak': '#BBBBBB',
      border: '#999999',
      'border-strong': '#666666',
      'border-weak': '#BBBBBB',
      'active-background': 'background-contrast',
      'active-text': 'text'
    },
    font: {
      family: 'Montserrat',
      style: 'normal',
      size: '18px',
      height: '20px'
    }
  },
  tab: {
    color: 'text-strong',
    active: {
      background: 'background-contrast'
    },
    border: {
      side: 'bottom',
      color: 'border',
      active: {
        color: 'border-strong'
      },
      disabled: {
        color: 'border-weak'
      },
      hover: {
        color: 'border'
      }
    },
    disabled: {
      color: 'text-weak'
    },
    hover: {
      background: 'background-contrast',
      color: 'text'
    },
    pad: 'small',
    margin: {
      horizontal: 'none'
    }
  }
});
