import { NumberFormatInterface, NumberFormatTypes } from '../number-formatter/number-formatter';

export class NumberFormatFactory {
  static currencyFactory = (currencyPrefix?: string, digits?: number): NumberFormatInterface => {
    return {
      digits: digits || 2,
      type: NumberFormatTypes.Currency,
      currencyPrefix,
    };
  };

  static percentageFactory = (digits?: number, suffix?: string): NumberFormatInterface => {
    return {
      digits: digits || 2,
      type: NumberFormatTypes.Percentage,
      suffix,
    };
  };

  static numberFactory = (digits?: number, suffix?: string): NumberFormatInterface => {
    return {
      digits: digits || 2,
      type: NumberFormatTypes.Number,
      suffix,
    };
  };

  static numberFixedFactory = (digits?: number): NumberFormatInterface => {
    return {
      digits: digits || 2,
      type: NumberFormatTypes.NumberFixed,
    };
  };

  static numberMinFixedFactory = (digits?: number): NumberFormatInterface => {
    return {
      digits: digits || 2,
      type: NumberFormatTypes.NumberMinFixed,
    };
  };

  static numberSuffixFactory = (digits?: number, suffix?: string): NumberFormatInterface => {
    return {
      digits: digits || 2,
      type: NumberFormatTypes.NumberSuffix,
      suffix,
    };
  };
}
