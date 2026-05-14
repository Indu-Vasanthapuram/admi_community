import { Box, Typography } from "@mui/material";

export default function Header() {
  return (
    <Box sx={{ p: 3, borderBottom: "1px solid #E5E7EB", bgcolor: "#fff" }}>
      <Typography variant="h5" fontWeight={700}>
        Community Admin Dashboard
      </Typography>
      <Typography variant="body2" color="#4B5563">
        Manage posts, moderate content, and monitor engagement
      </Typography>
    </Box>
  );
}