import { useState } from "react";
import { Box } from "@mui/material";
import Header from "../components/layout/Header";
import TabsNav from "../components/layout/TabsNav";

import MetricsCards from "../components/analytics/MetricsCards";
import ActivityChart from "../components/analytics/ActivityChart";
import CategoryPie from "../components/analytics/CategoryPie";

import PostList from "../components/posts/PostList";
import CommentList from "../components/comments/CommentList";
import ReportsList from "../components/reports/ReportsList";
import CategoryGrid from "../components/categories/CategoryGrid";
import EngagementPanel from "../components/engagement/EngagementPanel";

export default function Dashboard() {
  const [tab, setTab] = useState(0);

  return (
    <Box sx={{ bgcolor: "#F9FAFB", minHeight: "100vh" }}>
      <Header />
      <TabsNav tab={tab} setTab={setTab} />

      <Box sx={{ p: 3 }}>
        {tab === 0 && (
          <>
            <MetricsCards />
            <ActivityChart />
            <CategoryPie />
          </>
        )}
        {tab === 1 && <PostList />}
        {tab === 2 && <CommentList />}
        {tab === 3 && <ReportsList />}
        {tab === 4 && <CategoryGrid />}
        {tab === 5 && <EngagementPanel />}
      </Box>
    </Box>
  );
}