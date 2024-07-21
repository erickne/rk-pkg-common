import { EnvironmentVariables } from '../environment-variables/environment-variables';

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

export class NumberFormatter {
  /**
   * Format number with locale
   *
   * @example
   * ```typescript
   * const formatted = NumberFormatter.formatLocale(1234567.89, 'pt-BR', { style: 'currency', currency: 'BRL' })
   * console.log(formatted)
   * // Output: 'R$ 1.234.567,89'
   * ```
   *
   */
  static formatLocale(value: number, locale?: string, options?: Intl.NumberFormatOptions): string {
    if (isNaN(value)) return '';
    return new Intl.NumberFormat(locale, options).format(value);
  }

  /**
   * Format number
   *
   * @example
   * ```typescript
   * const formatted = NumberFormatter.format(1234567.89, { digits: 2, type: NumberFormatTypes.Currency, currencyPrefix: 'R$' })
   * console.log(formatted)
   * // Output: 'R$ 1.234.567,89'
   * ```
   *
   */
  static format(value: number, format?: NumberFormatInterface): string {
    if (value === undefined || value === null || isNaN(value)) return '';

    if (!format) {
      return value.toString();
    }

    const locale = EnvironmentVariables.locale();

    const intlFixed = NumberFormatter.formatLocale(value, locale, {
      maximumFractionDigits: format.digits,
      minimumFractionDigits: format.digits,
    });
    const intlMinFixed = NumberFormatter.formatLocale(value, locale, {
      maximumFractionDigits: format.digits,
      minimumFractionDigits: 0,
    });
    const intlFixedPerc = NumberFormatter.formatLocale(value * 100, locale, {
      maximumFractionDigits: format.digits,
      minimumFractionDigits: format.digits,
    });

    switch (format.type) {
      case NumberFormatTypes.NumberFixed:
        return intlFixed;
      case NumberFormatTypes.NumberMinFixed:
        return intlMinFixed;
      case NumberFormatTypes.Currency:
        return `${format.currencyPrefix}${intlFixed}`;
      case NumberFormatTypes.Percentage:
        return `${intlFixedPerc}%`;
      case NumberFormatTypes.Number:
        return value.toString();
      default:
        throw new Error('Invalid number format');
    }
  }

  /**
   * Format number with fixed digits
   *
   * @example
   * ```typescript
   * const formatted = NumberFormatter.formatFixed(1234567.89, 2)
   * console.log(formatted)
   * // Output: '1,234,567.89'
   * ```
   */
  static formatFixed(value: number, digits: number): string {
    return NumberFormatter.format(value, {
      digits,
      type: NumberFormatTypes.NumberFixed,
    });
  }

  /**
   * Format number with minimum fixed digits
   *
   * @example
   * ```typescript
   * const formatted = NumberFormatter.formatMinFixed(1234567.000089, 2)
   * console.log(formatted)
   * // Output: '1,234,567'
   * ```
   */
  static formatMinFixed(value: number, digits: number): string {
    return NumberFormatter.format(value, {
      digits,
      type: NumberFormatTypes.NumberMinFixed,
    });
  }

  /**
   * Format percentage
   *
   * @example
   * ```typescript
   * const formatted = NumberFormatter.formatPercentage(0.1234567, 2)
   * console.log(formatted)
   * // Output: '12.35%'
   * ```
   */
  static formatPercentage(value: number, digits?: number): string {
    return NumberFormatter.format(value, {
      digits: digits || 2,
      type: NumberFormatTypes.Percentage,
    });
  }

  /**
   * Format currency
   *
   * @example
   * ```typescript
   * const formatted = NumberFormatter.formatCurrency(1234567.89, 2, 'R$')
   * console.log(formatted)
   * // Output: 'R$ 1,234,567.89'
   * ```
   *
   */
  static formatCurrency(value: number, digits?: number, prefix?: string): string {
    return NumberFormatter.format(value, {
      digits: digits || 2,
      type: NumberFormatTypes.Currency,
      currencyPrefix: prefix || process.env.DEFAULT_CURRENCY || '$',
    });
  }

  /**
   * Format number with suffix
   *
   * @example
   * ```typescript
   * const formatted = NumberFormatter.formatSuffix(1234567.89, 2)
   * console.log(formatted)
   * // Output: '1.23M'
   * ```
   *
   */
  static formatSuffix(num: number, digits: number = 2): string {
    if (isNaN(num)) return '';

    let units = ['', 'K', 'M', 'B', 'T'];
    const locale = EnvironmentVariables.locale();
    if (locale === 'pt-BR') {
      units = ['', 'K', 'M', 'B', 'T'];
    }
    const unit = Math.floor((num.toFixed(0).length - 1) / 3) * 3;
    // const numStr = (num / ('1e'+unit)).toFixed(digits);
    const numStr = NumberFormatter.formatMinFixed(num / Math.pow(10, unit), digits);
    const unitStr = units[unit / 3];
    return `${numStr}${unitStr}`;
  }
}
