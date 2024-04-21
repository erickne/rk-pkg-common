import { NumberFormatter } from '../number-formatter/number-formatter';

export class FilesizeConverter {
  /**
   * Convert bytes to size
   *
   * @example
   * ```typescript
   * const size = FilesizeConverter.bytesToSize(1024)
   * console.log(size)
   * // Output: '1 KB'
   *
   * const size = FilesizeConverter.bytesToSize(10485.76)
   * console.log(size)
   * // Output: '10.25 KB'
   * ```
   */
  static bytesToSize(bytes: number, digits: number = 2): string {
    if (isNaN(bytes) || bytes < 0) return '0 KB';
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 Byte';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    const number = NumberFormatter.formatMinFixed(bytes / Math.pow(1024, i), digits);
    return number + ' ' + sizes[i];
  }
}
