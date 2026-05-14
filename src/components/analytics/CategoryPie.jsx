import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { Card, CardContent } from "@mui/material";

const data = [
  { name: "Java", value: 20 },
  { name: "Python", value: 25 },
  { name: "Web", value: 30 },
  { name: "DSA", value: 15 },
];

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6"];

export default function CategoryPie() {
  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <h3>Posts by Category</h3>
        <PieChart width={400} height={300}>
          <Pie data={data} dataKey="value" outerRadius={100}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </CardContent>
    </Card>
  );
}