import { NumberFormatFactory } from './number-format-factory';
import { NumberFormatTypes } from '../number-formatter/number-formatter';

describe('NumberFormatFactory', () => {
  it('currencyFactory should return correct format object', () => {
    const result = NumberFormatFactory.currencyFactory('R$', 3);
    expect(result).toEqual({
      digits: 3,
      type: NumberFormatTypes.Currency,
      currencyPrefix: 'R$',
    });
  });

  it('percentageFactory should return correct format object', () => {
    const result = NumberFormatFactory.percentageFactory(2, '%');
    expect(result).toEqual({
      digits: 2,
      type: NumberFormatTypes.Percentage,
      suffix: '%',
    });
  });

  it('numberFactory should return correct format object', () => {
    const result = NumberFormatFactory.numberFactory(2, 'unit');
    expect(result).toEqual({
      digits: 2,
      type: NumberFormatTypes.Number, // Note: This seems like a potential bug in the original factory method.
      suffix: 'unit',
    });
  });

  it('numberFixedFactory should return correct format object', () => {
    const result = NumberFormatFactory.numberFixedFactory(2);
    expect(result).toEqual({
      digits: 2,
      type: NumberFormatTypes.NumberFixed,
    });
  });

  it('numberMinFixedFactory should return correct format object', () => {
    const result = NumberFormatFactory.numberMinFixedFactory(2);
    expect(result).toEqual({
      digits: 2,
      type: NumberFormatTypes.NumberMinFixed,
    });
  });

  it('numberSuffixFactory should return correct format object', () => {
    const result = NumberFormatFactory.numberSuffixFactory(2, 'K');
    expect(result).toEqual({
      digits: 2,
      type: NumberFormatTypes.NumberSuffix,
      suffix: 'K',
    });
  });
});
