import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent } from "@mui/material";

const data = [
  { day: "Mon", users: 100, posts: 20 },
  { day: "Tue", users: 200, posts: 40 },
  { day: "Wed", users: 150, posts: 35 },
  { day: "Thu", users: 300, posts: 60 },
  { day: "Fri", users: 250, posts: 50 },
];

export default function ActivityChart() {
  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <h3>Daily Activity Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line dataKey="users" stroke="#3B82F6" />
            <Line dataKey="posts" stroke="#10B981" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}