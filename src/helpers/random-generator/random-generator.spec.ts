import {RandomGenerator} from "./random-generator";
import moment from "moment";

describe('RandomGenerator', () => {

  describe('generateString', () => {

    // generates a string of default length 12 when no argument is provided
    it('should generate a string of default length 12 when no argument is provided', () => {
      const result = RandomGenerator.generateString();
      expect(result).toHaveLength(12);
    });

    // generates a string of specified length when a positive integer is provided
    it('should generate a string of specified length when a positive integer is provided', () => {
      const length = 8;
      const result = RandomGenerator.generateString(length);
      expect(result).toHaveLength(length);
    });

    // handles length of 0 by returning an empty string
    it('should handle length of 0 by returning an empty string', () => {
      const result = RandomGenerator.generateString(0);
      expect(result).toBe('');
    });

    // handles negative length by returning an empty string
    it('should handle negative length by returning an empty string', () => {
      const result = RandomGenerator.generateString(-5);
      expect(result).toBe('');
    });

  });

  describe('generateInt', () => {

    // generates a random integer within the default range when no input is provided
    it('should generate a random integer within the default range when no input is provided', () => {
      const randomInt = RandomGenerator.generateInt();
      expect(randomInt).toBeGreaterThanOrEqual(0);
      expect(randomInt).toBeLessThanOrEqual(100000);
    });

    // generates a random integer within the specified min and max range
    it('should generate a random integer within the specified min and max range', () => {
      const min = 10;
      const max = 20;
      const randomInt = RandomGenerator.generateInt({min, max});
      expect(randomInt).toBeGreaterThanOrEqual(min);
      expect(randomInt).toBeLessThanOrEqual(max);
    });

    // generates a random integer when min is 0 and max is 0
    it('should generate a random integer when min is 0 and max is 0', () => {
      const min = 0;
      const max = 0;
      const randomInt = RandomGenerator.generateInt({min, max});
      expect(randomInt).toBe(0);
    });

    // generates a random integer when min is negative and max is positive
    it('should generate a random integer when min is negative and max is positive', () => {
      const min = -10;
      const max = 10;
      const randomInt = RandomGenerator.generateInt({min, max});
      expect(randomInt).toBeGreaterThanOrEqual(min);
      expect(randomInt).toBeLessThanOrEqual(max);
    });

  });

  describe('generateBoolean', () => {

    // truePercentage is 0, always returns false
    it('should always return false when truePercentage is 0', () => {
      const truePercentage = 0;
      const iterations = 10000;
      for (let i = 0; i < iterations; i++) {
        expect(RandomGenerator.generateBoolean(truePercentage)).toBe(false);
      }
    });

    // truePercentage is 100, always returns true
    it('should always return true when truePercentage is 100', () => {
      const truePercentage = 100;
      const iterations = 10000;
      for (let i = 0; i < iterations; i++) {
        expect(RandomGenerator.generateBoolean(truePercentage)).toBe(true);
      }
    });

  });

  describe('generateTimestamp', () => {

    // returns current Unix timestamp
    it('should return current Unix timestamp', () => {
      const timestamp = RandomGenerator.generateTimestamp();
      const currentUnixTimestamp = Math.floor(Date.now() / 1000);
      expect(timestamp).toBe(currentUnixTimestamp);
    });

    // returns a number
    it('should return a number', () => {
      const timestamp = RandomGenerator.generateTimestamp();
      expect(typeof timestamp).toBe('number');
    });

    // timestamp generation during leap seconds
    it('should handle timestamp generation during leap seconds', () => {
      const mockDate = new Date('2016-12-31T23:59:60Z');
      jest.spyOn(global.Date, 'now').mockImplementation(() => mockDate.getTime());
      const timestamp = RandomGenerator.generateTimestamp();
      expect(timestamp).toBe(Math.floor(mockDate.getTime() / 1000));
      jest.spyOn(global.Date, 'now').mockRestore();
    });

    // timestamp generation at the exact moment of a daylight saving time change
    it('should handle timestamp generation at the exact moment of a daylight saving time change', () => {
      const mockDate = new Date('2021-03-14T02:00:00Z'); // Example DST change date
      jest.spyOn(global.Date, 'now').mockImplementation(() => mockDate.getTime());
      const timestamp = RandomGenerator.generateTimestamp();
      expect(timestamp).toBe(Math.floor(mockDate.getTime() / 1000));
      jest.spyOn(global.Date, 'now').mockRestore();
    });

  });

  describe('generateDateBetween', () => {

    // generates a date within the given range
    it('should generate a date within the given range', () => {
      const start = moment('2023-01-01');
      const end = moment('2023-12-31');
      const result = RandomGenerator.generateDateBetween(start, end);
      expect(result.isBetween(start, end, undefined, '[]')).toBe(true);
    });

    // generates different dates on multiple calls with the same range
    it('should generate different dates on multiple calls with the same range', () => {
      const start = moment('2020-01-01');
      const end = moment('2023-12-31');
      const result1 = RandomGenerator.generateDateBetween(start, end);
      const result2 = RandomGenerator.generateDateBetween(start, end);
      expect(result1.isSame(result2)).toBe(false);
    });

    // both dates are the same
    it('should return the same date when both dates are the same', () => {
      const date1 = moment('2023-01-01');
      const date2 = moment('2023-01-01');
      const result = RandomGenerator.generateDateBetween(date1, date2);
      expect(result.isSame(date1)).toBe(true);
    });

    // date1 is after date2
    it('should generate a date between two given dates when date1 is after date2', () => {
      const date1 = moment('2023-12-31');
      const date2 = moment('2023-01-01');
      const result = RandomGenerator.generateDateBetween(date1, date2);
      expect(result.isBetween(date2, date1, undefined, '[]')).toBe(true);
    });


  });

});
