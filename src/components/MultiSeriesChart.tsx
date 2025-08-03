import * as d3 from "d3";
import { useEffect, useRef } from "react";
import type { MultiSeriesChartProps } from "../types/types";

const MultiSeriesChart = ({ data }: MultiSeriesChartProps) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const margin = { top: 20, right: 20, bottom: 30, left: 40 };
    const width = 1200 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;
    const colors = ["blue", "green", "red"];
    const svg = d3.select(svgRef.current);

    svg
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom);

    const chartGroup = svg
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .style("background-color", "#eee")
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const seriesCount = data[0][1].length;
    const seriesData = Array.from(
      { length: seriesCount },
      (_, i) =>
        data.map(([t, v]) => [t, v[i]]) as Array<[number, number | null]>
    );

    const filteredData = seriesData
      .flat()
      .filter(([_, value]) => value !== null) as Array<[number, number]>;

    console.log("filteredData in multiChart: => ", data);
    const xScale = d3
      .scaleLinear()
      .domain([
        d3.min(filteredData, (d) => d[0]) ?? 0,
        d3.max(filteredData, (d) => d[0]) ?? 60000,
      ])
      .range([0, width]);

    const yScale = d3
      .scaleLinear()
      .domain([
        d3.min(filteredData, (d) => d[1]) ?? 10,
        d3.max(filteredData, (d) => d[1]) ?? 20,
      ])
      .range([height, 0]);

    chartGroup
      .append("g")
      .attr("transform", `translate(0, ${height})`)
      .call(d3.axisBottom(xScale));

    chartGroup.append("g").call(d3.axisLeft(yScale));

    seriesData.forEach((series, idx) => {
      const filtered = series.filter(([_, v]) => v !== null) as Array<
        [number, number]
      >;
      console.log(filtered);
      const line = d3
        .line<[number, number]>()
        .x((d) => xScale(d[0]))
        .y((d) => yScale(d[1]))
        .curve(d3.curveLinear);
      console.log("line:", filtered);
      chartGroup
        .append("path")
        .datum(filtered)
        .attr("fill", "none")
        .attr("stroke", colors[idx])
        .attr("stroke-width", 2)
        .attr("d", line);
    });
  }, [data]);

  return <svg ref={svgRef} />;
};

export default MultiSeriesChart;
