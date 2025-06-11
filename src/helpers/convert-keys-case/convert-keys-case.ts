/**
 * A utility class for converting object keys between snake_case and camelCase.
 */
export class ConvertKeysCase {
  /**
   * Converts a snake_case string to camelCase.
   *
   * @example
   * ```typescript
   * const camel = ConvertKeysCase.snakeToCamel('example_string');
   * console.log(camel); // Output: 'exampleString'
   * ```
   * @param {string} str - The snake_case string to convert.
   * @returns {string} - The converted camelCase string.
   */
  static snakeToCamel = (str: string): string => {
    return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
  };

  /**
   * Recursively converts all keys in an object from snake_case to camelCase.
   *
   * @example
   * ```typescript
   * const obj = { example_key: 'value' };
   * const converted = ConvertKeysCase.convertKeysSnakeToCamelCase(obj);
   * console.log(converted); // Output: { exampleKey: 'value' }
   * ```
   * @param {any} obj - The object to convert.
   * @returns {any} - The object with keys converted to camelCase.
   */
  static convertKeysSnakeToCamelCase = (obj: any): any => {
    if (Array.isArray(obj)) {
      return obj.map(ConvertKeysCase.convertKeysSnakeToCamelCase);
    } else if (obj !== null && typeof obj === 'object') {
      return Object.keys(obj).reduce((acc, key) => {
        const camelKey = ConvertKeysCase.snakeToCamel(key);
        acc[camelKey] = ConvertKeysCase.convertKeysSnakeToCamelCase(obj[key]);
        return acc;
      }, {} as any);
    } else {
      return obj;
    }
  };

  /**
   * Converts a camelCase string to snake_case.
   *
   * @example
   * ```typescript
   * const snake = ConvertKeysCase.camelToSnake('exampleString');
   * console.log(snake); // Output: 'example_string'
   * ```
   * @param {string} str - The camelCase string to convert.
   * @returns {string} - The converted snake_case string.
   */
  static camelToSnake = (str: string): string => {
    return str.replace(/([A-Z])/g, '_$1').toLowerCase();
  };

  /**
   * Recursively converts all keys in an object from camelCase to snake_case.
   *
   * @example
   * ```typescript
   * const obj = { exampleKey: 'value' };
   * const converted = ConvertKeysCase.convertKeysCamelToSnake(obj);
   * console.log(converted); // Output: { example_key: 'value' }
   * ```
   * @param {any} obj - The object to convert.
   * @returns {any} - The object with keys converted to snake_case.
   */
  static convertKeysCamelToSnake = (obj: any): any => {
    if (Array.isArray(obj)) {
      return obj.map(ConvertKeysCase.convertKeysCamelToSnake);
    } else if (obj !== null && typeof obj === 'object') {
      return Object.keys(obj).reduce((acc, key) => {
        const snakeKey = ConvertKeysCase.camelToSnake(key);
        acc[snakeKey] = ConvertKeysCase.convertKeysCamelToSnake(obj[key]);
        return acc;
      }, {} as any);
    } else {
      return obj;
    }
  };
}
