```js
const chart = new EvolutionChart({
    title: 'Test Chart',
    numberFormat: {
        digits: 2,
        type: ChartNumberTypes.Number,
    },
    direction: ChartDirections.Up,
    groupBy: ChartGroupBy.Month,
    numberFormat: {
        digits: 2,
        type: ChartNumberTypes.Number,
    },
    range: {
        key: ChartRanges.RangeCustom,
        actualDateStart: moment(new Date('2021-01-01')),
        actualDateEnd: moment(new Date('2021-12-31')),
    },
});

chart.addSerie({
    name: 'Venda de Roupa',
    color: 'blue',
    type: EvolutionChartSerieTypes.Bar,
    values: [
        {
            value: 15,
            xLabel: '2021-01-01',
        },
        {
            value: 16,
            xLabel: '2021-01-02',
        },
        {
            value: 19,
            xLabel: '2021-01-03',
        },
    ],
});

chart.addSerie({
    name: 'Meta',
    color: 'red',
    type: EvolutionChartSerieTypes.Line,
    values: [
        {
            value: 17,
            xLabel: '2021-01-01',
        },
        {
            value: 17,
            xLabel: '2021-01-02',
        },
        {
            value: 17,
            xLabel: '2021-01-03',
        },
    ],
});

chart.export();
```
