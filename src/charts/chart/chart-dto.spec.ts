import moment from 'moment';
import {
  ChartExportInterface,
  ChartGroupBy,
  ChartNumberTypes,
  ChartRangeExportInterface,
  ChartTypes,
} from './chart';

import * as chartDTOSpy from './chart-dto';
import { chartConstructPropsDTO, chartDTO, chartRangeDTO } from './chart-dto';

import { ChartException } from './chart-exception';
import { chartExportMock } from './chart.mock';
import { progressChartDTOMock } from '../progress-chart/progress-chart-dto.mock';
import { pieChartDTOMock } from '../pie-chart/pie-chart-dto.mock';
import { metricChartDTOMock } from '../metric-chart/metric-chart-dto.mock';
import { evolutionChartDTOMock } from '../evolution-chart/evolution-chart-dto.mock';
import { EvolutionChart, EvolutionChartExportInterface } from '../evolution-chart/evolution-chart';
import { ChartRanges } from '../helpers/chart-range-calculator/chart-range-calculator';
import { ProgressChart, ProgressChartExportInterface } from '../progress-chart/progress-chart';
import { PieChart, PieChartExportInterface } from '../pie-chart/pie-chart';
import { MetricChart, MetricChartExportInterface } from '../metric-chart/metric-chart';

describe('chartDTO', () => {
  describe('chartConstructPropsDTO', () => {
    it('should return a ChartConstructInterface object with the correct values set', () => {
      // Arrange
      const data = {
        extra: {
          v: 1,
        },
        numberFormat: {
          digits: 2,
          type: ChartNumberTypes.NumberFixed,
        },
        range: {
          key: ChartRanges.Range7,
          actualDateStart: '2021-01-01',
          actualDateEnd: '2022-01-01',
        },
        showLegend: false,
        subtitle: 'subtitle',
        title: 'Title',
        type: ChartTypes.Progress, // any ChartTypes...
      };

      // Act
      const result = chartConstructPropsDTO(data);

      // Assert
      expect(result.title).toBe('Title');
      expect(result.subtitle).toBe('subtitle');
      expect(result.numberFormat.digits).toBe(2);
      expect(result.numberFormat.type).toBe(ChartNumberTypes.NumberFixed);
      expect(result.extra?.v).toBe(1);
    });

    it('should call chartRangeDTO correct values', () => {
      // Arrange
      const data = {
        extra: {
          v: 1,
        },
        numberFormat: {
          digits: 2,
          type: ChartNumberTypes.NumberFixed,
        },
        range: {
          key: ChartRanges.Range7,
          actualDateStart: '2021-01-01',
          actualDateEnd: '2022-01-01',
        },
        showLegend: false,
        subtitle: 'subtitle',
        title: 'Title',
        type: ChartTypes.Progress, // any ChartTypes...
      };
      const spy = jest.spyOn(chartDTOSpy, 'chartRangeDTO');

      // Act
      chartConstructPropsDTO(data);

      // Assert
      expect(spy).toHaveBeenCalledWith(data.range);
      spy.mockRestore();
    });
  });

  describe('chartRangeDTO', () => {
    it('should return a ChartRangeInterface object with the correct key, actualDateStart, and actualDateEnd properties', () => {
      // Arrange
      const data: ChartRangeExportInterface = {
        key: ChartRanges.Range7,
        actualDateStart: '2021-01-01',
        actualDateEnd: '2021-01-07',
      };

      // Act
      const result = chartRangeDTO(data);

      // Assert
      expect(result).toEqual({
        key: ChartRanges.Range7,
        defaultGroupBy: ChartGroupBy.Day,
        actualDateStart: moment('2021-01-01'),
        actualDateEnd: moment('2021-01-07'),
        compareDateStart: null,
        compareDateEnd: null,
      });
    });

    it('should return a ChartRangeInterface object with the correct compareDateStart and compareDateEnd properties', () => {
      // Arrange
      const data: ChartRangeExportInterface = {
        key: ChartRanges.Range7,
        actualDateStart: '2021-01-01',
        actualDateEnd: '2021-01-07',
        compareDateStart: '2020-12-25',
        compareDateEnd: '2020-12-31',
      };

      // Act
      const result = chartRangeDTO(data);

      // Assert
      expect(result).toEqual({
        key: ChartRanges.Range7,
        defaultGroupBy: ChartGroupBy.Day,
        actualDateStart: moment('2021-01-01'),
        actualDateEnd: moment('2021-01-07'),
        compareDateStart: moment('2020-12-25'),
        compareDateEnd: moment('2020-12-31'),
      });
    });

    it('should throw an error when the key property is not a valid ChartRanges enum value', () => {
      // Arrange
      const data: ChartRangeExportInterface = {
        key: 'InvalidRange',
        actualDateStart: '2021-01-01',
        actualDateEnd: '2021-01-07',
      };

      // Act & Assert
      expect(() => chartRangeDTO(data)).toThrowError('Invalid chart range');
    });

    it('should throw an error when the actualDateStart property is not present', () => {
      // Arrange
      const data: ChartRangeExportInterface = {
        key: ChartRanges.Range7,
        actualDateStart: '',
        actualDateEnd: '2021-01-07',
      };

      // Act & Assert
      expect(() => chartRangeDTO(data)).toThrowError('Invalid actual date start');
    });

    it('should throw an error when the actualDateEnd property is not present', () => {
      // Arrange
      const data: ChartRangeExportInterface = {
        key: ChartRanges.Range7,
        actualDateStart: '2021-01-07',
        actualDateEnd: '',
      };

      // Act & Assert
      expect(() => chartRangeDTO(data)).toThrowError('Invalid actual date end');
    });

    it('should throw an error when the actualDateStart property is not a valid date string', () => {
      // Arrange
      const data: ChartRangeExportInterface = {
        key: 'Range7',
        actualDateStart: 'invalid',
        actualDateEnd: '2021-01-07',
      };

      // Act & Assert
      expect(() => chartRangeDTO(data)).toThrowError('Invalid actual date start');
    });

    it('should throw an error when the actualDateEnd property is not a valid date string', () => {
      // Arrange
      const data: ChartRangeExportInterface = {
        key: 'Range7',
        actualDateStart: '2021-01-01',
        actualDateEnd: 'invalid',
      };

      // Act & Assert
      expect(() => chartRangeDTO(data)).toThrowError('Invalid actual date end');
    });

    it('should throw an error when the compareDateStart property is not a valid date string', () => {
      // Arrange
      const data: ChartRangeExportInterface = {
        key: 'Range7',
        actualDateStart: '2021-01-01',
        actualDateEnd: '2021-01-07',
        compareDateStart: 'invalid',
        compareDateEnd: '2020-12-31',
      };

      // Act & Assert
      expect(() => chartRangeDTO(data)).toThrowError('Invalid compare date start');
    });

    it('should throw an error when the compareDateEnd property is not a valid date string', () => {
      // Arrange
      const data: ChartRangeExportInterface = {
        key: 'Range7',
        actualDateStart: '2021-01-01',
        actualDateEnd: '2021-01-07',
        compareDateStart: '2020-12-25',
        compareDateEnd: 'invalid',
      };

      // Act & Assert
      expect(() => chartRangeDTO(data)).toThrowError('Invalid compare date end');
    });
  });

  describe('chartDTO', () => {
    it('should return a ProgressChart instance when given valid data for a Progress chart', () => {
      // Arrange
      const data: ProgressChartExportInterface = progressChartDTOMock();

      // Act
      const result = chartDTO(data);

      // Assert
      expect(result).toBeInstanceOf(ProgressChart);
    });

    it('should return a PieChart instance when given valid data for a Pie chart', () => {
      // Arrange
      const data: PieChartExportInterface = pieChartDTOMock();

      // Act
      const result = chartDTO(data);

      // Assert
      expect(result).toBeInstanceOf(PieChart);
    });

    it('should return a MetricChart instance when given valid data for a Metric chart', () => {
      // Arrange
      const data: MetricChartExportInterface = metricChartDTOMock();

      // Act
      const result = chartDTO(data);

      // Assert
      expect(result).toBeInstanceOf(MetricChart);
    });

    it('should return a EvolutionChart instance when given valid data for a Evolution chart', () => {
      // Arrange
      const data: EvolutionChartExportInterface = evolutionChartDTOMock();

      // Act
      const result = chartDTO(data);

      // Assert
      expect(result).toBeInstanceOf(EvolutionChart);
    });

    // Given invalid data for a chart type, it should throw a ChartException with an error message
    it('should throw a ChartException with an error message when given invalid data for a chart type', () => {
      // Arrange
      const data: ChartExportInterface = chartExportMock({
        type: 'any_type' as ChartTypes,
      });

      // Act & Assert
      expect(() => chartDTO(data)).toThrow(ChartException);
      expect(() => chartDTO(data)).toThrow('Invalid chart type');
    });
  });
});
