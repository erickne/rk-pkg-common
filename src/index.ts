//CHARTS
import * as Chart from './charts/chart/chart';
import * as ChartDto from './charts/chart/chart-dto';
import * as ChartMock from './charts/chart/chart.mock';
import * as ChartException from './charts/chart/chart-exception';
import * as EvolutionChart from './charts/evolution-chart/evolution-chart';
import * as EvolutionChartMock from './charts/evolution-chart/evolution-chart.mock';
import * as PieChart from './charts/pie-chart/pie-chart';
import * as PieChartMock from './charts/pie-chart/pie-chart.mock';
import * as MetricChart from './charts/metric-chart/metric-chart';
import * as MetricChartMock from './charts/metric-chart/metric-chart.mock';
import * as ProgressChart from './charts/progress-chart/progress-chart';
import * as ProgressChartMock from './charts/progress-chart/progress-chart.mock';
//HELPERS
import * as RandomGenerator from './helpers/random-generator/random-generator';
import * as EnvironmentVariables from './helpers/environment-variables/environment-variables';
import * as FilesizeConverter from './helpers/filesize-converter/filesize-converter';
import * as NumberFormatter from './helpers/number-formatter/number-formatter';
import * as NumberFormatFactory from './helpers/number-format-factory/number-format-factory';
//ACL
import * as AclResourceService from './acl/acl-resource/acl-resource.service';
import * as AclPermissionError from './acl/helpers/acl-permission-error';
import * as AclInterface from './acl/interfaces/acl.interface';

const Acl = {
    AclResourceService,
    AclPermissionError,
    AclInterface
}
const Helpers = {
  EnvironmentVariables,
  FilesizeConverter,
  NumberFormatFactory,
  NumberFormatter,
  RandomGenerator,
};


const Charts = {
  Chart,
  ChartDto,
  ChartMock,
  ChartException,
  EvolutionChart,
  EvolutionChartMock,
  PieChart,
  PieChartMock,
  MetricChart,
  MetricChartMock,
  ProgressChart,
  ProgressChartMock
}

export { Charts, Helpers, Acl };
