import moment, {Moment} from 'moment';

export class RandomGenerator {
  /**
   * Generate a random string
   *
   * @example
   * ```typescript
   * const random = RandomGenerator.generateString(12)
   * console.log(random)
   * // Output: '12aed356F1rr'
   * ```
   *
   */
  static generateString(length = 12): string {
    return Array.from({length}, () => Math.random().toString(36)[2]).join('');
  }

  /**
   * Generate a random Int
   *
   * @example
   * ```typescript
   * const random = RandomGenerator.generateInt({min:10, max: 20})
   * console.log(random)
   * // Output: 15
   * ```
   *
   */
  static generateInt(input?: { min?: number; max: number }): number {
    const { min = 0, max = 100000 } = input || {};
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Generate a random Boolean
   * @param truePercentage - The percentage of the time the result should be true
   *
   * @example
   * ```typescript
   * const random = RandomGenerator.generateBoolean(70)
   * console.log(random)
   * // Output: true (with 70% probability)
   * ```
   *
   */
  static generateBoolean(truePercentage?: number): boolean {
    return Math.random() < truePercentage / 100;
  }

  /**
   * Generate timestamp unit formatted
   * @example
   * ```typescript
   * const timestamp = RandomGenerator.generateTimestamp()
   * console.log(timestamp)
   * // Output: 1631530000
   * ```
   */
  static generateTimestamp(): number {
    return moment().unix();
  }

  static generateDateBetween(date1: Moment, date2: Moment): Moment {
    const startDate = moment.min(date1, date2);
    const endDate = moment.max(date1, date2);
    const randomTime = startDate.valueOf() + Math.random() * (endDate.valueOf() - startDate.valueOf());
    return moment(randomTime)
  }
}
