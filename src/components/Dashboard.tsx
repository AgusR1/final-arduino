import { useEffect, useState } from "react";
import {
  Container,
  Card,
  Title,
  Text,
  SimpleGrid,
  Group,
  SegmentedControl,
  Stack,
} from "@mantine/core";
import { SensorLineChart } from "./Charts";

type Measurement = {
  id: number;
  city: string;
  temperature: number;
  humidity: number;
  pressure: number;
  createdAt: string;
};

export default function Dashboard() {
  const [sensorData, setSensorData] = useState<Measurement[]>([]);
  const [range, setRange] = useState<"12h" | "24h" | "7d" | "30d">("24h");

  useEffect(() => {
    fetch(`http://192.168.1.16:3001/api/measurements/range/${range}`)
      .then((r) => r.json())
      .then(setSensorData)
      .catch(console.error);
  }, [range]);

  return (
    <Container size={1400} py="lg">
      {/* Filtros */}
      <Card shadow="xs" padding="md" radius="md" withBorder mb="lg">
        <Stack gap={8}>
          <Title order={4}>Intervalo Temporal</Title>

          <Group justify="flex-start">
            <SegmentedControl
              value={range}
              onChange={(v) => setRange(v as any)}
              size="md"
              data={[
                { label: "12h", value: "12h" },
                { label: "24h", value: "24h" },
                { label: "7 días", value: "7d" },
                { label: "30 días", value: "30d" },
              ]}
            />
          </Group>
        </Stack>
      </Card>

      {/* Ubicación */}
      <Card shadow="xs" padding="md" radius="md" withBorder mb="lg">
        <Group justify="space-between" align="center">
          <Title order={4}>Ubicación</Title>
          <Text fw={600} size="lg">
            {sensorData[0]?.city ?? "Cargando..."}
          </Text>
        </Group>
      </Card>

      {/* Charts */}
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
        <Card shadow="xs" padding="md" radius="md" withBorder style={{ minHeight: 350 }}>
          <Title order={5} mb="sm">Temperatura (°C)</Title>
          <SensorLineChart
            dataKey="temperature"
            color="rgb(255, 99, 132)"
            sensorData={sensorData}
            range={range}
            yMin={-10}
            yMax={50}
          />
        </Card>

        <Card shadow="xs" padding="md" radius="md" withBorder style={{ minHeight: 350 }}>
          <Title order={5} mb="sm">Humedad (%)</Title>
          <SensorLineChart
            dataKey="humidity"
            color="rgb(54, 162, 235)"
            sensorData={sensorData}
            range={range}
            yMin={0}
            yMax={100}
          />
        </Card>

        <Card shadow="xs" padding="md" radius="md" withBorder style={{ minHeight: 350 }}>
          <Title order={5} mb="sm">Presión (hPa)</Title>
          <SensorLineChart
            dataKey="pressure"
            color="rgb(75, 192, 192)"
            sensorData={sensorData}
            range={range}
            yMin={900}
            yMax={1100}
          />
        </Card>
      </SimpleGrid>
    </Container>
  );
}
