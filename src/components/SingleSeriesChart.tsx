import * as d3 from "d3";
import { useEffect, useRef } from "react";
import type { SingleSeriesChartProps } from "../types/types";

const SingleSeriesChart = ({ data }: SingleSeriesChartProps) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const margin = { top: 40, right: 20, bottom: 20, left: 40 };
    const width = 1200 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const svg = d3
      .select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .style("background-color", "#eee")
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);
    const filteredData = data.filter((d) => d[1] !== null);
    console.log(filteredData);
    const xScale = d3
      .scaleLinear()
      .domain([0, filteredData.length - 1])
      .range([0, width]);

    const yScale = d3
      .scaleLinear()
      .domain([
        d3.min(filteredData, (d) => d[1]) ?? 0,
        d3.max(filteredData, (d) => d[1]) ?? 1,
      ])
      .range([height, 0]);

    const line = d3
      .line<[number, number | null]>()
      .x((d) => xScale(d[0]))
      .y((d) => yScale(d[1] as number))
      .curve(d3.curveLinear);
    svg
      .append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(xScale));

    svg.append("g").call(d3.axisLeft(yScale));

    svg
      .append("path")
      .datum(filteredData)
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 1)
      .attr("d", line);
  }, []);

  return <svg ref={svgRef} />;
};

export default SingleSeriesChart;
