import { chartNumberFormat } from './chart-number-format';
import { ChartNumberTypes } from '../../chart/chart';

describe('chartNumberFormat', () => {
  it('should return a string with the value formatted as a fixed number with the specified number of digits when the numberFormat type is NumberFixed', () => {
    const value = 10.12345;
    const numberFormat = {
      digits: 2,
      type: ChartNumberTypes.NumberFixed,
    };

    const result = chartNumberFormat({ value, numberFormat });

    expect(result).toBe('10.12');
  });

  it('should return a string with the value formatted as a currency with the specified currency prefix and fixed number of digits when the numberFormat type is Currency', () => {
    const value = 10.12345;
    const numberFormat = {
      digits: 2,
      type: ChartNumberTypes.Currency,
      currencyPrefix: '$',
    };

    const result = chartNumberFormat({ value, numberFormat });

    expect(result).toBe('$10.12');
  });

  it('should return a string with the value formatted as a percentage when the numberFormat type is Percentage', () => {
    const value = 0.512;
    const numberFormat = {
      digits: 1,
      type: ChartNumberTypes.Percentage,
    };

    const result = chartNumberFormat({ value, numberFormat });

    expect(result).toBe('51.2%');
  });

  it('should return a string with the value formatted as a fixed number with the specified number of digits when the numberFormat type is NumberFixed and the input value is NaN', () => {
    const value = NaN;
    const numberFormat = {
      digits: 2,
      type: ChartNumberTypes.NumberFixed,
    };

    const result = chartNumberFormat({ value, numberFormat });

    expect(result).toBe('');
  });

  it('should return a string with the value formatted as a fixed number with the specified number of digits when the numberFormat type is NumberFixed and the input value is Infinity or -Infinity', () => {
    const value = Infinity;
    const numberFormat = {
      digits: 2,
      type: ChartNumberTypes.NumberFixed,
    };

    const result = chartNumberFormat({ value, numberFormat });

    expect(result).toBe('Infinity');
  });
});
