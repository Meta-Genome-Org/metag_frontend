import { describe, expect, it } from 'vitest';
import convertData from './convertData';

const modulus = (value, unit) => ({
  'tensile-modulus': [{ values: { 'tensile-modulus-value': value } }, { units: unit }],
});

describe('convertData', () => {
  it('converts modulus values from MPa to GPa', () => {
    const { data, units } = convertData([modulus(2000, 'MPa')], 'tensile-modulus', 'GPa');

    expect(data[0]['tensile-modulus'][0].values['tensile-modulus-value']).toBeCloseTo(2);
    expect(data[0]['tensile-modulus'][1].units).toBe('GPa');
    expect(units).toEqual([{ keyword: 'KPa' }, { keyword: 'MPa' }, { keyword: 'GPa' }]);
  });

  it('defaults modulus output to MPa when no unit is requested', () => {
    const yieldStrength = [{ 'yield-strength': [{ values: { v: 0.5 } }, { units: 'GPa' }] }];

    const { data } = convertData(yieldStrength, 'yield-strength', '');

    expect(data[0]['yield-strength'][0].values.v).toBe(500);
    expect(data[0]['yield-strength'][1].units).toBe('MPa');
  });

  it('converts bulk density from g/cm³ to kg/m³ and defaults to kg/m³', () => {
    const density = [{ 'bulk-density': [{ values: { 'bulk-density': 0.25 } }, { units: 'g/cm\u00b3' }] }];

    const { data, units } = convertData(density, 'bulk-density', '');

    expect(data[0]['bulk-density'][0].values['bulk-density']).toBe(250);
    expect(data[0]['bulk-density'][1].units).toBe('kg/m\u00b3');
    expect(units).toEqual([{ keyword: 'g/cm\u00b3' }, { keyword: 'kg/m\u00b3' }]);
  });

  it('leaves entries with no values untouched', () => {
    const missing = [{ 'tensile-modulus': [{ values: null }, { units: null }] }];

    const { data } = convertData(missing, 'tensile-modulus', 'GPa');

    expect(data[0]['tensile-modulus']).toEqual([{ values: null }, { units: null }]);
  });

  it('parses Poisson ratio and couple constant values as floats', () => {
    const ratios = [
      { 'tensile-poissons-ratio': [{ values: { a: '0.3' } }, { units: null }] },
    ];

    const { data, units } = convertData(ratios, 'tensile-poissons-ratio', null);

    expect(data[0]['tensile-poissons-ratio'][0].values.a).toBe(0.3);
    expect(units).toEqual([{ keyword: null }]);
  });
});
