import { ChartConstructPropsInterface, ChartGroupBy, ChartMessageTypes } from './chart';
import { ChartStub } from './chart.stub';
import moment from 'moment';
import { chartConstructPropsMock } from './chart.mock';
import { NumberFormatTypes } from '../../helpers/number-formatter/number-formatter';
import { NumberFormatFactory } from '../../helpers/number-format-factory/number-format-factory';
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
        type: NumberFormatTypes.Number,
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
        type: 'invalid' as NumberFormatTypes, // Invalid number format
      },
      range: {
        key: ChartRanges.Range365,
        actualDateStart: moment(),
        actualDateEnd: moment().add(7, 'days'),
        defaultGroupBy: ChartGroupBy.Day,
      },
    };
    const { sut } = makeSut(props);

    expect(() => sut.formatValue(10)).toThrow(Error);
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
        type: NumberFormatTypes.Number,
      },
    };

    const { sut } = makeSut(props);

    expect(sut.formatValue(10.1)).toBe('10.1');
  });

  test('should format value fixed', () => {
    const props: ChartConstructPropsInterface = {
      ...chartConstructPropsMock(),
      numberFormat: {
        digits: 3,
        type: NumberFormatTypes.NumberFixed,
      },
    };

    const { sut } = makeSut(props);

    expect(sut.formatValue(10.1)).toBe('10,100');
    expect(sut.formatValue(12.3456)).toBe('12,346');
  });

  test('should format value currency', () => {
    const props: ChartConstructPropsInterface = {
      ...chartConstructPropsMock(),
      numberFormat: {
        digits: 3,
        type: NumberFormatTypes.Currency,
        currencyPrefix: 'R$ ',
      },
    };

    const { sut } = makeSut(props);

    expect(sut.formatValue(10.1)).toBe('R$ 10,100');
  });

  test('should format value percent', () => {
    const props: ChartConstructPropsInterface = {
      ...chartConstructPropsMock(),
      numberFormat: {
        digits: 3,
        type: NumberFormatTypes.Percentage,
      },
    };

    const { sut } = makeSut(props);

    expect(sut.formatValue(0.101)).toBe('10,100%');
  });

  test('should set tooltip', () => {
    const { sut } = makeSut(chartConstructPropsMock());

    sut.setTooltip('Test Tooltip');
    expect(sut.tooltip).toBe('Test Tooltip');
  });

  test('should set numberFormat', () => {
    const { sut } = makeSut(chartConstructPropsMock());

    sut.setNumberFormat(NumberFormatFactory.numberMinFixedFactory());
    expect(sut.numberFormat.type).toBe(NumberFormatTypes.NumberMinFixed);
  });

  test('should set extra', () => {
    const { sut } = makeSut(chartConstructPropsMock());

    sut.setExtra({ prop: 'value' });
    expect(sut.extra.prop).toBe('value');
  });

  test('should export range', () => {
    const { sut } = makeSut(chartConstructPropsMock());

    const rangeExport = sut.rangeExport();
    expect(rangeExport.key).toBeTruthy();
  });
  test('should prepare export', () => {
    const { sut } = makeSut(chartConstructPropsMock());

    const prepareExport = sut.prepareExport({ prop: 'value' });
    expect(prepareExport.range).toBeTruthy();
  });
});
