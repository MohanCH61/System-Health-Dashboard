import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

function CpuChart({ history }) {

  const data = history.map(item => ({
    time: item.timestamp,
    cpu: item.cpu_usage
  })).reverse();

  return (

    <div style={{ marginTop: "30px" }}>

      <h3>CPU Usage Trend</h3>

      <LineChart width={600} height={250} data={data}>

        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />

        <Line
          type="monotone"
          dataKey="cpu"
          stroke="#8884d8"
        />

      </LineChart>

    </div>

  );
}

export default CpuChart;