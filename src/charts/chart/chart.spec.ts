import {
  ChartConstructPropsInterface,
  ChartGroupBy,
  ChartMessageTypes,
  ChartNumberTypes,
} from './chart';
import { ChartStub } from './chart.stub';
import moment from 'moment';
import { chartConstructPropsMock } from './chart.mock';
import { ChartException } from './chart-exception';
import { ChartRanges } from '../helpers/chart-range-calculator/chart-range-calculator';

const makeSut = (chartProps: ChartConstructPropsInterface) => {
  return {
    sut: new ChartStub(chartProps),
  };
};

describe('Chart', () => {
  test('should instantiate Chart with valid ChartConstructInterface object', () => {
    const props: ChartConstructPropsInterface = {
      title: 'Test Chart',
      numberFormat: {
        digits: 2,
        type: ChartNumberTypes.Number,
      },
      range: {
        key: ChartRanges.Range365,
        actualDateStart: moment(),
        actualDateEnd: moment().add(7, 'days'),
        defaultGroupBy: ChartGroupBy.Day,
      },
    };

    const { sut } = makeSut(props);

    expect(sut.title).toBe('Test Chart');
    expect(sut.numberFormat.digits).toBe(2);
    expect(sut.range.key).toBe(ChartRanges.Range365);
  });

  test('should throw ChartException when invalid number format is used with formatValue method', () => {
    const props: ChartConstructPropsInterface = {
      title: 'Test Chart',
      numberFormat: {
        digits: 2,
        type: 'invalid' as ChartNumberTypes, // Invalid number format
      },
      range: {
        key: ChartRanges.Range365,
        actualDateStart: moment(),
        actualDateEnd: moment().add(7, 'days'),
        defaultGroupBy: ChartGroupBy.Day,
      },
    };
    const { sut } = makeSut(props);

    expect(() => sut.formatValue(10)).toThrow(ChartException);
  });

  test('should add message calling addMessage', () => {
    const chart = new ChartStub(chartConstructPropsMock());
    chart.addMessage({ message: 'good message', type: ChartMessageTypes.Success });
    expect(chart.messages.length).toBe(1);
  });

  test('should format value number', () => {
    const props: ChartConstructPropsInterface = {
      ...chartConstructPropsMock(),
      numberFormat: {
        digits: 2,
        type: ChartNumberTypes.Number,
      },
    };

    const { sut } = makeSut(props);

    expect(sut.formatValue(10.1)).toBe(10.1);
  });

  test('should format value fixed', () => {
    const props: ChartConstructPropsInterface = {
      ...chartConstructPropsMock(),
      numberFormat: {
        digits: 3,
        type: ChartNumberTypes.NumberFixed,
      },
    };

    const { sut } = makeSut(props);

    expect(sut.formatValue(10.1)).toBe('10.100');
    expect(sut.formatValue(12.3456)).toBe('12.346');
  });

  test('should format value currency', () => {
    const props: ChartConstructPropsInterface = {
      ...chartConstructPropsMock(),
      numberFormat: {
        digits: 3,
        type: ChartNumberTypes.Currency,
        currencyPrefix: 'R$ ',
      },
    };

    const { sut } = makeSut(props);

    expect(sut.formatValue(10.1)).toBe('R$ 10.100');
  });

  test('should format value percent', () => {
    const props: ChartConstructPropsInterface = {
      ...chartConstructPropsMock(),
      numberFormat: {
        digits: 3,
        type: ChartNumberTypes.Percentage,
      },
    };

    const { sut } = makeSut(props);

    expect(sut.formatValue(0.101)).toBe('10.100%');
  });
});
