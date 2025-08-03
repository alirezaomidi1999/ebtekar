import type { ChartRenderrProps } from "../types/types";
import MultiSeriesChart from "./MultiSeriesChart";
import SingleSeriesChart from "./SingleSeriesChart";

const ChartRender = ({ chart }: ChartRenderrProps) => {
  const isMulti = Array.isArray(chart.data[0][1]);

  return (
    <div style={{ textAlign: "center", marginBottom: "40px" }}>
      <h2>{chart.title}</h2>
      {isMulti ? (
        <MultiSeriesChart
          data={
            chart.data as Array<
              [number, [number | null, number | null, number | null]]
            >
          }
        />
      ) : (
        <SingleSeriesChart
          data={chart.data as Array<[number, number | null]>}
        />
      )}
    </div>
  );
};

export default ChartRender;
