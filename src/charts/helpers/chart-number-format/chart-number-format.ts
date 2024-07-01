import {ChartNumberFormat, ChartNumberTypes} from '../../chart/chart';
import {ChartException} from '../../chart/chart-exception';

export const chartNumberFormat = ({
  value,
  numberFormat,
}: {
  value: number;
  numberFormat?: ChartNumberFormat;
}): string | number => {
  if (!value) return '';
  switch (numberFormat.type) {
    case ChartNumberTypes.NumberFixed:
      return value.toFixed(numberFormat.digits);
    case ChartNumberTypes.Currency:
      return `${numberFormat.currencyPrefix}${formatter.format(value)}`;
    case ChartNumberTypes.Percentage:
      return `${(value * 100).toFixed(numberFormat.digits)}%`;
    case ChartNumberTypes.Number:
      return value;
    default:
      throw new ChartException('Invalid number format');
  }
};

const formatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});
