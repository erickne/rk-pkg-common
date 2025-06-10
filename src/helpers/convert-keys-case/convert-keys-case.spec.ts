import { ConvertKeysCase } from './convert-keys-case';

describe('ConvertKeysCase', () => {
  describe('snakeToCamel', () => {
    it('should convert snake_case to camelCase', () => {
      expect(ConvertKeysCase.snakeToCamel('example_string')).toBe('exampleString');
    });

    it('should convert multiple underscores', () => {
      expect(ConvertKeysCase.snakeToCamel('first_second_third')).toBe('firstSecondThird');
    });

    it('should handle strings with no underscores', () => {
      expect(ConvertKeysCase.snakeToCamel('examplestring')).toBe('examplestring');
    });

    it('should handle empty strings', () => {
      expect(ConvertKeysCase.snakeToCamel('')).toBe('');
    });

    it('should handle single character after underscore', () => {
      expect(ConvertKeysCase.snakeToCamel('test_a')).toBe('testA');
    });

    it('should handle underscore at the end', () => {
      expect(ConvertKeysCase.snakeToCamel('test_')).toBe('test_');
    });
  });

  describe('convertKeysSnakeToCamelCase', () => {
    it('should convert object keys from snake_case to camelCase', () => {
      const obj = { example_key: 'value', another_key: 123 };
      const expected = { exampleKey: 'value', anotherKey: 123 };
      expect(ConvertKeysCase.convertKeysSnakeToCamelCase(obj)).toEqual(expected);
    });

    it('should handle nested objects', () => {
      const obj = { nested_object: { inner_key: 'value', deep_nested: { very_deep: 'test' } } };
      const expected = { nestedObject: { innerKey: 'value', deepNested: { veryDeep: 'test' } } };
      expect(ConvertKeysCase.convertKeysSnakeToCamelCase(obj)).toEqual(expected);
    });

    it('should handle arrays', () => {
      const arr = [{ example_key: 'value' }, { another_key: 'test' }];
      const expected = [{ exampleKey: 'value' }, { anotherKey: 'test' }];
      expect(ConvertKeysCase.convertKeysSnakeToCamelCase(arr)).toEqual(expected);
    });

    it('should handle arrays with nested objects', () => {
      const arr = [{ nested_obj: { inner_key: 'value' } }];
      const expected = [{ nestedObj: { innerKey: 'value' } }];
      expect(ConvertKeysCase.convertKeysSnakeToCamelCase(arr)).toEqual(expected);
    });

    it('should handle empty objects', () => {
      expect(ConvertKeysCase.convertKeysSnakeToCamelCase({})).toEqual({});
    });

    it('should handle empty arrays', () => {
      expect(ConvertKeysCase.convertKeysSnakeToCamelCase([])).toEqual([]);
    });

    it('should handle primitive values', () => {
      expect(ConvertKeysCase.convertKeysSnakeToCamelCase('string')).toBe('string');
      expect(ConvertKeysCase.convertKeysSnakeToCamelCase(123)).toBe(123);
      expect(ConvertKeysCase.convertKeysSnakeToCamelCase(true)).toBe(true);
      expect(ConvertKeysCase.convertKeysSnakeToCamelCase(null)).toBe(null);
    });
  });

  describe('camelToSnake', () => {
    it('should convert camelCase to snake_case', () => {
      expect(ConvertKeysCase.camelToSnake('exampleString')).toBe('example_string');
    });

    it('should convert multiple uppercase letters', () => {
      expect(ConvertKeysCase.camelToSnake('firstSecondThird')).toBe('first_second_third');
    });

    it('should handle strings with no uppercase letters', () => {
      expect(ConvertKeysCase.camelToSnake('examplestring')).toBe('examplestring');
    });

    it('should handle empty strings', () => {
      expect(ConvertKeysCase.camelToSnake('')).toBe('');
    });

    it('should handle single uppercase letter', () => {
      expect(ConvertKeysCase.camelToSnake('testA')).toBe('test_a');
    });

    it('should handle string starting with uppercase', () => {
      expect(ConvertKeysCase.camelToSnake('ExampleString')).toBe('_example_string');
    });

    it('should handle consecutive uppercase letters', () => {
      expect(ConvertKeysCase.camelToSnake('XMLHttpRequest')).toBe('_x_m_l_http_request');
    });
  });

  describe('convertKeysCamelToSnake', () => {
    it('should convert object keys from camelCase to snake_case', () => {
      const obj = { exampleKey: 'value', anotherKey: 123 };
      const expected = { example_key: 'value', another_key: 123 };
      expect(ConvertKeysCase.convertKeysCamelToSnake(obj)).toEqual(expected);
    });

    it('should handle nested objects', () => {
      const obj = { nestedObject: { innerKey: 'value', deepNested: { veryDeep: 'test' } } };
      const expected = { nested_object: { inner_key: 'value', deep_nested: { very_deep: 'test' } } };
      expect(ConvertKeysCase.convertKeysCamelToSnake(obj)).toEqual(expected);
    });

    it('should handle arrays', () => {
      const arr = [{ exampleKey: 'value' }, { anotherKey: 'test' }];
      const expected = [{ example_key: 'value' }, { another_key: 'test' }];
      expect(ConvertKeysCase.convertKeysCamelToSnake(arr)).toEqual(expected);
    });

    it('should handle arrays with nested objects', () => {
      const arr = [{ nestedObj: { innerKey: 'value' } }];
      const expected = [{ nested_obj: { inner_key: 'value' } }];
      expect(ConvertKeysCase.convertKeysCamelToSnake(arr)).toEqual(expected);
    });

    it('should handle empty objects', () => {
      expect(ConvertKeysCase.convertKeysCamelToSnake({})).toEqual({});
    });

    it('should handle empty arrays', () => {
      expect(ConvertKeysCase.convertKeysCamelToSnake([])).toEqual([]);
    });

    it('should handle primitive values', () => {
      expect(ConvertKeysCase.convertKeysCamelToSnake('string')).toBe('string');
      expect(ConvertKeysCase.convertKeysCamelToSnake(123)).toBe(123);
      expect(ConvertKeysCase.convertKeysCamelToSnake(true)).toBe(true);
      expect(ConvertKeysCase.convertKeysCamelToSnake(null)).toBe(null);
    });
  });
});
