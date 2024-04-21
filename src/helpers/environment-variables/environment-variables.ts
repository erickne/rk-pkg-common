/**
 * Environment variables helper
 *
 */
export class EnvironmentVariables {
  /**
   * Get the current environment locale
   *
   * @example
   * ```typescript
   * const locale = EnvironmentVariables.locale()
   * console.log(locale)
   * // Output: 'en-US'
   * ```
   *
   */
  static locale(defaultLocale?: string) {
    return defaultLocale || process.env.LOCALE || process.env.LANGUAGE;
  }
}
