import {NumberFormatter, NumberFormatTypes} from './number-formatter';

describe('NumberFormatter', () => {
  describe('format', () => {
    // Should format a number with fixed digits correctly
    it('should format a number with fixed digits correctly when valid format is provided', () => {
      const value = 12323.456789;
      const format = {
        digits: 2,
        type: NumberFormatTypes.NumberFixed,
      };

      const result = NumberFormatter.format(value, format);

      expect(result).toBe('12.323,46');
    });

    // should format a number as string if no props are passed
    it('should format a number as string if no props are passed', () => {
      const value = 12323.456789;

      const result = NumberFormatter.format(value);

      expect(result).toBe('12323.456789');
    });

    // Should format a number as currency correctly
    it('should format a number as currency correctly when valid format is provided', () => {
      const value = 123.456789;
      const format = {
        digits: 2,
        type: NumberFormatTypes.Currency,
        currencyPrefix: '$',
      };

      const result = NumberFormatter.format(value, format);

      expect(result).toBe('$123,46');
    });

    // Should format a number as percentage correctly
    it('should format a number as percentage correctly when valid format is provided', () => {
      const value = 0.123456789;
      const format = {
        digits: 2,
        type: NumberFormatTypes.Percentage,
      };

      const result = NumberFormatter.format(value, format);

      expect(result).toBe('12,35%');
    });

    // Should format a number with 0 digits correctly
    it('should format a number with 0 digits correctly when valid format is provided', () => {
      const value = 123.456789;
      const format = {
        digits: 0,
        type: NumberFormatTypes.NumberFixed,
      };

      const result = NumberFormatter.format(value, format);

      expect(result).toBe('123');
    });

    // Should format a negative number correctly
    it('should format a negative number correctly when valid format is provided', () => {
      const value = -123.456789;
      const format = {
        digits: 2,
        type: NumberFormatTypes.NumberFixed,
      };

      const result = NumberFormatter.format(value, format);

      expect(result).toBe('-123,46');
    });
  });

  describe('formatLocale', () => {
    // Should format a positive integer with default locale and options
    it('should format a positive integer with default locale and options', () => {
      const value = 12345;
      const expected = '12,345';

      const result = NumberFormatter.formatLocale(value);

      expect(result).toBe(expected);
    });

    // Should format a negative float with specified locale and options
    it('should format a negative float with specified locale and options', () => {
      const value = -123.45;
      const locale = 'fr-FR';
      const options = { style: 'currency', currency: 'EUR' };

      const result = NumberFormatter.formatLocale(value, locale, options);

      // Don't change to space
      expect(result).toContain('-123,45 €');
    });

    // Should format a zero with specified locale and options
    it('should format a zero with specified locale and options', () => {
      const value = 0;
      const locale = 'de-DE';
      const options = { style: 'percent' };

      // Don't change to space
      const expected = '0 %';

      const result = NumberFormatter.formatLocale(value, locale, options);

      expect(result).toBe(expected);
    });

    // Should throw an error if value is NaN
    it('should throw an error if value is NaN', () => {
      const value = NaN;

      expect(NumberFormatter.formatLocale(value)).toBe('');
    });

    // Should format a large number with specified locale and options
    it('should format a large number with specified locale and options', () => {
      const value = 1234567890;
      const locale = 'en-US';
      const options = { notation: 'compact' } as Intl.NumberFormatOptions;
      const expected = '1.2B';

      const result = NumberFormatter.formatLocale(value, locale, options);

      expect(result).toBe(expected);
    });

    // Should format a small number with specified locale and options
    it('should format a small number with specified locale and options', () => {
      const value = 0.000123;
      const locale = 'pt-BR';
      const options = { style: 'percent', maximumFractionDigits: 4 } as Intl.NumberFormatOptions;
      const expected = '0,0123%';

      const result = NumberFormatter.formatLocale(value, locale, options);

      expect(result).toBe(expected);
    });
  });

  describe('formatFixed', () => {
    // Returns a string with the fixed number of digits after the decimal point.
    it('should return a string with the fixed number of digits after the decimal point', () => {
      const value = 10.123456789;
      const digits = 3;
      const expected = '10,123';

      const result = NumberFormatter.formatFixed(value, digits);

      expect(result).toBe(expected);
    });

    // Returns an empty string when the input value is not a number.
    it('should return an empty string when the input value is not a number', () => {
      const value = NaN;
      const digits = 2;
      const expected = '';

      const result = NumberFormatter.formatFixed(value, digits);

      expect(result).toBe(expected);
    });

    // Returns a string with the fixed number of digits after the decimal point when the input value is zero.
    it('should return a string with the fixed number of digits after the decimal point when the input value is zero', () => {
      const value = 0;
      const digits = 4;
      const expected = '0,0000';

      const result = NumberFormatter.formatFixed(value, digits);

      expect(result).toBe(expected);
    });

    // Returns a string with the fixed number of digits after the decimal point when the input value is negative.
    it('should return a string with the fixed number of digits after the decimal point when the input value is negative', () => {
      const value = -123.456789;
      const digits = 2;
      const expected = '-123,46';

      const result = NumberFormatter.formatFixed(value, digits);

      expect(result).toBe(expected);
    });

    // Returns a string with the fixed number of digits after the decimal point when the input value is very large.
    it('should return a string with the fixed number of digits after the decimal point when the input value is very large', () => {
      const value = 3456789.987654321;
      const digits = 5;
      const expected = '3.456.789,98765';

      const result = NumberFormatter.formatFixed(value, digits);

      expect(result).toBe(expected);
    });

    // Returns a string with the fixed number of digits after the decimal point when the input value is very small.
    it('should return a string with the fixed number of digits after the decimal point when the input value is very small', () => {
      const value = 0.00000000123456789;
      const digits = 8;
      const expected = '0,00000000';

      const result = NumberFormatter.formatFixed(value, digits);

      expect(result).toBe(expected);
    });
  });

  describe('formatPercentage', () => {
    // Returns a string with a percentage sign appended to the end of the formatted number
    it('should append a percentage sign to the end of the formatted number', () => {
      const value = 0.5;
      const result = NumberFormatter.formatPercentage(value);
      expect(result).toBe('50,00%');
    });

    // Returns a string with the correct number of digits after the decimal point
    it('should return a string with the correct number of digits after the decimal point', () => {
      const value = 0.12345;
      const result = NumberFormatter.formatPercentage(value, 3);
      expect(result).toBe('12,345%');
    });

    // Returns a string with the correct number of digits before the decimal point
    it('should return a string with the correct number of digits before the decimal point', () => {
      const value = 123.45;
      const result = NumberFormatter.formatPercentage(value, 2);
      expect(result).toBe('12.345,00%');
    });

    // Returns an empty string when the input value is NaN
    it('should return an empty string when the input value is NaN', () => {
      const value = NaN;
      const result = NumberFormatter.formatPercentage(value);
      expect(result).toBe('');
    });

    // Returns an empty string when the input value is undefined
    it('should return an empty string when the input value is undefined', () => {
      const value = undefined;
      const result = NumberFormatter.formatPercentage(value);
      expect(result).toBe('');
    });

    // Returns an empty string when the input value is null
    it('should return an empty string when the input value is null', () => {
      const value = null;
      const result = NumberFormatter.formatPercentage(value);
      expect(result).toBe('');
    });
  });

  describe('formatCurrency', () => {
    // Returns a string with the currency symbol and the formatted value when given a valid number, digits and prefix
    it('should return a string with the currency symbol and the formatted value when given a valid number, digits and prefix', () => {
      const value = 1000;
      const digits = 2;
      const prefix = '$';

      const result = NumberFormatter.formatCurrency(value, digits, prefix);

      expect(result).toBe('$1.000,00');
    });

    // Returns a string with the currency symbol and the formatted value when given a valid number and digits, but no prefix
    it('should return a string with the currency symbol and the formatted value when given a valid number and digits, but no prefix', () => {
      const value = 1000;
      const digits = 2;

      const result = NumberFormatter.formatCurrency(value, digits);

      expect(result).toBe('$1.000,00');
    });

    // Returns a string with the default currency symbol and the formatted value when given a valid number and no digits or prefix
    it('should return a string with the default currency symbol and the formatted value when given a valid number and no digits or prefix', () => {
      const value = 1000;

      const result = NumberFormatter.formatCurrency(value);

      expect(result).toBe('$1.000,00');
    });

    // Returns an empty string when given null or undefined
    it('should return an empty string when given null', () => {
      const value = null;

      const result = NumberFormatter.formatCurrency(value);

      expect(result).toBe('');
    });

    // Returns an empty string when given null or undefined
    it('should return an empty string when given undefined', () => {
      const value = undefined;

      const result = NumberFormatter.formatCurrency(value);

      expect(result).toBe('');
    });
  });

  describe('formatMinFixed', () => {
    it('should return a string with the minimum number of digits after the decimal point', () => {
      const value = 10.123456;
      const digits = 2;
      const result = NumberFormatter.formatMinFixed(value, digits);
      expect(result).toBe('10,12');
    });
    it('should return a string with the minimum number of digits after the decimal point', () => {
      const value = 10.0000123456;
      const digits = 2;
      const result = NumberFormatter.formatMinFixed(value, digits);
      expect(result).toBe('10');
    });
  });

  describe('formatSuffix', () => {
    // Returns a string with the correct suffix for a number in the thousands range
    it('should return a string with the correct suffix for a number in the thousands range', () => {
      const num = 567890;
      const expected = '567,89K';
      const result = NumberFormatter.formatSuffix(num, 2);
      expect(result).toEqual(expected);
    });

    // Returns a string with the correct suffix for a number in the millions range
    it('should return a string with the correct suffix for a number in the millions range', () => {
      const num = 5000000;
      const expected = '5M';
      const result = NumberFormatter.formatSuffix(num);
      expect(result).toEqual(expected);
    });

    // Returns a string with the correct suffix for a number in the billions range
    it('should return a string with the correct suffix for a number in the billions range', () => {
      const num = 5000000000;
      const expected = '5B';
      const result = NumberFormatter.formatSuffix(num);
      expect(result).toEqual(expected);
    });

    // Returns the input number as a string with no suffix when it is less than 1000
    it('should return the input number as a string with no suffix when it is less than 1000', () => {
      const num = 500;
      const expected = '500';
      const result = NumberFormatter.formatSuffix(num);
      expect(result).toEqual(expected);
    });

    // Returns a string with the correct suffix for a number in the thousands range when the input number is between 1000 and 999999
    it('should return a string with the correct suffix for a number in the thousands range when the input number is between 1000 and 999999', () => {
      const num = 500000;
      const expected = '500K';
      const result = NumberFormatter.formatSuffix(num);
      expect(result).toEqual(expected);
    });

    // Returns a string with the correct suffix for a number in the millions range when the input number is between 1000000 and 999999999
    it('should return a string with the correct suffix for a number in the millions range when the input number is between 1000000 and 999999999', () => {
      const num = 500000000;
      const expected = '500M';
      const result = NumberFormatter.formatSuffix(num);
      expect(result).toEqual(expected);
    });
  });
});
