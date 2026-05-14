import { Tabs, Tab } from "@mui/material";
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  Flag,
  FolderTree,
  TrendingUp,
} from "lucide-react";

export default function TabsNav({ tab, setTab }) {
  return (
    <Tabs value={tab} onChange={(e, v) => setTab(v)} variant="scrollable">
      <Tab icon={<LayoutDashboard size={18} />} label="Analytics" />
      <Tab icon={<FileText size={18} />} label="Posts" />
      <Tab icon={<MessageSquare size={18} />} label="Comments" />
      <Tab icon={<Flag size={18} />} label="Reports" />
      <Tab icon={<FolderTree size={18} />} label="Categories" />
      <Tab icon={<TrendingUp size={18} />} label="Engagement" />
    </Tabs>
  );
}