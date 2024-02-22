import {ProgressChart} from "./progress-chart";
import {progressChartDTO} from "./progress-chart-dto";
import {progressChartDTOMock} from "./progress-chart-dto.mock";
import {ChartNumberTypes, ChartTypes} from "../chart/chart";
import {ChartRanges} from "../helpers/chart-range-calculator/chart-range-calculator";
import * as chartDTO from "../chart/chart-dto";


describe('progressChartDTO', () => {

  it('should return a ProgressChart object with the correct values set', () => {
    // Arrange
    const data = progressChartDTOMock({
      extra: {
        v: 1
      },
      numberFormat: {
        digits: 2,
        type: ChartNumberTypes.NumberFixed
      },
      range: {
        key: ChartRanges.Range7,
        actualDateStart: '2021-01-01',
        actualDateEnd: '2022-01-01',
      },
      showLegend: false,
      subtitle: "subtitle",
      title: "Title",
      type: ChartTypes.Progress,
      data: {
        max: 100,
        min: 0,
        value: 50,
        valueFormatted: "50.00",
      },
    })

    // Act
    const result = progressChartDTO(data);

    // Assert
    expect(result).toBeInstanceOf(ProgressChart);
    expect(result.type).toBe(ChartTypes.Progress);
    expect(result.max).toBe(100);
    expect(result.min).toBe(0);
    expect(result.value).toBe(50);
    // expect(result.title).toBe('Title');
    // expect(result.subtitle).toBe('subtitle');
    // expect(result.range.key).toBe(ChartRanges.Range7);
    // expect(result.range.actualDateStart.format('YYYY-MM-DD HH:mm:ss')).toBe(moment('2021-01-01').format('YYYY-MM-DD HH:mm:ss'));
    // expect(result.range.actualDateEnd.format('YYYY-MM-DD HH:mm:ss')).toBe(moment('2022-01-01').format('YYYY-MM-DD HH:mm:ss'));
    // expect(result.numberFormat.digits).toBe(2)
    // expect(result.numberFormat.type).toBe(ChartNumberTypes.NumberFixed)
    // expect(result.extra?.v).toBe( 1);
  });

  it('should call chartConstructPropsDTO with the correct values set', () => {

    // Arrange
    const spy = jest.spyOn(chartDTO, 'chartConstructPropsDTO')
    const data = progressChartDTOMock({
      extra: {
        v: 1
      },
      numberFormat: {
        digits: 2,
        type: ChartNumberTypes.NumberFixed
      },
      range: {
        key: ChartRanges.Range7,
        actualDateStart: '2021-01-01',
        actualDateEnd: '2022-01-01',
      },
      showLegend: false,
      subtitle: "subtitle",
      title: "Title",
      type: ChartTypes.Progress,
      data: {
        max: 100,
        min: 0,
        value: 50,
        valueFormatted: "50.00",
      },
    })

    // Act
    progressChartDTO(data);

    expect(spy).toHaveBeenCalledWith(data);

    // Restore the original implementation
    spy.mockRestore();
  });


});
