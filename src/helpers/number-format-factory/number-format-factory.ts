export enum NumberFormatTypes {
  Number = 'number',
  NumberFixed = 'number-fixed',
  NumberMinFixed = 'number-min-fixed',
  NumberSuffix = 'number-suffix',
  Currency = 'currency',
  Percentage = 'percentage',
}

export interface NumberFormatInterface {
  digits: number;
  type: NumberFormatTypes;
  currencyPrefix?: string;
  suffix?: string;
}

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
      type: NumberFormatTypes.Percentage,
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
