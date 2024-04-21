import { FilesizeConverter } from './filesize-converter';

describe('FileSizeConverter', () => {
  // Should convert bytes to KB
  it('should convert bytes to KB when given a positive number', () => {
    const bytes = 1024;
    const expected = '1 KB';
    const result = FilesizeConverter.bytesToSize(bytes);
    expect(result).toEqual(expected);
  });

  // Should convert bytes to MB
  it('should convert bytes to MB when given a positive number', () => {
    const bytes = 1048576;
    const expected = '1 MB';
    const result = FilesizeConverter.bytesToSize(bytes);
    expect(result).toEqual(expected);
  });

  // Should convert bytes to GB
  it('should convert bytes to GB when given a positive number', () => {
    const bytes = 1073741824;
    const expected = '1 GB';
    const result = FilesizeConverter.bytesToSize(bytes);
    expect(result).toEqual(expected);
  });

  // Should handle negative input
  it('should handle negative input when given a negative number', () => {
    const bytes = -1024;
    const expected = '0 KB';
    const result = FilesizeConverter.bytesToSize(bytes);
    expect(result).toEqual(expected);
  });

  // Should handle non-numeric input
  it('should handle non-numeric input when given a non-numeric value', () => {
    const bytes = NaN;
    const expected = '0 KB';
    const result = FilesizeConverter.bytesToSize(bytes);
    expect(result).toEqual(expected);
  });

  // Should handle very large input
  it('should handle very large input when given a very large number', () => {
    const bytes = 107374182412435;
    const expected = '97,66 TB';
    const result = FilesizeConverter.bytesToSize(bytes);
    expect(result).toEqual(expected);
  });
});
