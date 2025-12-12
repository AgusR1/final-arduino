import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend);

function generateFixedLabels(range: "12h" | "24h" | "7d" | "30d") {
  const labels: string[] = [];

  if (range === "12h") {
    for (let h = 0; h < 12; h++) labels.push(`${h}:00`);
  }

  if (range === "24h") {
    for (let h = 0; h < 24; h++) labels.push(h.toString().padStart(2, "0") + ":00");
  }

  if (range === "7d") {
    for (let d = 6; d >= 0; d--)
      labels.push(`-${d}d`);
  }

  if (range === "30d") {
    for (let d = 29; d >= 0; d--)
      labels.push(`-${d}d`);
  }

  return labels;
}

export function SensorLineChart({
                                  dataKey,
                                  sensorData,
                                  range,
                                  color = "rgb(99, 102, 241)",
                                  yMin,
                                  yMax,
                                }: {
  dataKey: string;
  sensorData: any[];
  range: "12h" | "24h" | "7d" | "30d";
  color?: string;
  yMin?: number;
  yMax?: number;
}) {

  const labels = generateFixedLabels(range);
  const map: Record<string, number | null> = {};
  labels.forEach((l) => (map[l] = null));

  sensorData.forEach((d) => {
    const date = new Date(d.createdAt);

    if (range === "12h" || range === "24h") {
      const hour = date.getHours().toString().padStart(2, "0") + ":00";
      if (map[hour] !== undefined) map[hour] = d[dataKey];
    }

    if (range === "7d" || range === "30d") {
      const diffDays = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
      const key = `-${diffDays}d`;
      if (map[key] !== undefined) map[key] = d[dataKey];
    }
  });

  const data = {
    labels,
    datasets: [
      {
        label: dataKey,
        data: labels.map((h) => map[h]),
        borderColor: color,
        backgroundColor: color.replace("rgb", "rgba").replace(")", ",0.3)"),
        borderWidth: 2,
        pointRadius: 2,
        tension: 0.3,
        spanGaps: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        min: yMin ?? undefined,
        max: yMax ?? undefined,
      },
      x: {
        grid: { display: false },
      },
    },
  };

  return (
    <div style={{ height: 220 }}>
      <Line data={data} options={options} />
    </div>
  );
}
