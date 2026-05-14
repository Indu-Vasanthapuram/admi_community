import React, { useState } from "react";
import {
  Card,
  CardContent,
  Box,
  Typography,
  Button,
  Chip,
} from "@mui/material";

import FlagIcon from "@mui/icons-material/Flag";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import BlockIcon from "@mui/icons-material/Block";

const initialReports = [
  {
    id: 1,
    type: "Spam",
    content: "Buy cheap followers now!!!",
    author: "User123",
    reporter: "Admin1",
    status: "Pending",
    date: "2026-05-12",
  },
  {
    id: 2,
    type: "Harassment",
    content: "This user is abusive in comments",
    author: "User456",
    reporter: "Admin2",
    status: "Pending",
    date: "2026-05-13",
  },
];

export default function ReportsList() {
  const [reports, setReports] = useState(initialReports);

  const resolveReport = (id) => {
    setReports(
      reports.map((r) =>
        r.id === id ? { ...r, status: "Resolved" } : r
      )
    );
  };

  const dismissReport = (id) => {
    setReports(reports.filter((r) => r.id !== id));
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        Reports Management
      </Typography>

      {reports.map((report) => (
        <Card key={report.id} sx={{ mb: 2 }}>
          <CardContent>

            {/* Header */}
            <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
              <FlagIcon color="error" />

              <Chip label={report.type} color="error" size="small" />
              <Chip label={report.status} size="small" />
            </Box>

            {/* Content */}
            <Typography fontWeight={600}>
              "{report.content}"
            </Typography>

            {/* Meta */}
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Author: {report.author} • Reporter: {report.reporter} • {report.date}
            </Typography>

            {/* Actions */}
            {report.status === "Pending" && (
              <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<CheckCircleIcon />}
                  onClick={() => resolveReport(report.id)}
                >
                  Resolve
                </Button>

                <Button
                  size="small"
                  variant="outlined"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={() => dismissReport(report.id)}
                >
                  Dismiss
                </Button>

                <Button
                  size="small"
                  variant="contained"
                  color="error"
                  startIcon={<BlockIcon />}
                >
                  Suspend User
                </Button>
              </Box>
            )}

          </CardContent>
        </Card>
      ))}
    </Box>
  );
}