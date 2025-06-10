export class ConvertKeysCase {
  static snakeToCamel = (str: string): string => {
    return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
  };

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

  static camelToSnake = (str: string): string => {
    return str.replace(/([A-Z])/g, '_$1').toLowerCase();
  };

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
