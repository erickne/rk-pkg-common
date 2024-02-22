import {ChartNumberFormat, ChartNumberTypes} from "../../chart/chart";
import {ChartException} from "../../chart/chart-exception";

export const chartNumberFormat = ({
                                    value, numberFormat
                                  }: {
  value: number, numberFormat?: ChartNumberFormat
}): string | number => {

  switch (numberFormat.type) {
    case ChartNumberTypes.NumberFixed:
      return value.toFixed(numberFormat.digits);
    case ChartNumberTypes.Currency:
      return `${numberFormat.currencyPrefix}${value.toFixed(numberFormat.digits)}`;
    case ChartNumberTypes.Percentage:
      return `${(value * 100).toFixed(numberFormat.digits)}%`;
    case ChartNumberTypes.Number:
      return value;
    default:
      throw new ChartException('Invalid number format');
  }

}
