export type ChartData = {
  title: string;
  data: Array<[number, number | [number | null, number | null, number | null]]>;
};
export type ChartRenderrProps = {
  chart: {
    title: string;
    data: Array<
      [number, number | [number | null, number | null, number | null]]
    >;
  };
};
export type SingleSeriesChartProps = {
  data: Array<[number, number | null]>;
};
export type MultiSeriesChartProps = {
  data: Array<[number, [number | null, number | null, number | null]]>;
};
