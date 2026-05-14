import { Grid, Card, CardContent, Typography } from "@mui/material";
import { Users, FileText, TrendingUp, Award } from "lucide-react";

const data = [
  { title: "Daily Active Users", value: 423, icon: Users },
  { title: "Posts Today", value: 55, icon: FileText },
  { title: "Total Engagement", value: "1.2k", icon: TrendingUp },
  { title: "Top Contributors", value: 24, icon: Award },
];

export default function MetricsCards() {
  return (
    <Grid container spacing={3}>
      {data.map((item, i) => {
        const Icon = item.icon;
        return (
          <Grid item xs={12} md={3} key={i}>
            <Card>
              <CardContent>
                <Icon size={24} />
                <Typography variant="h5">{item.value}</Typography>
                <Typography>{item.title}</Typography>
              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}