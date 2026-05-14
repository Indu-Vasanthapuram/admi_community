import React, { useState } from "react";
import {
  Card,
  CardContent,
  Box,
  Typography,
  Button,
  Chip,
  Divider,
} from "@mui/material";

import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonIcon from "@mui/icons-material/Person";

const initialComments = [
  {
    id: 1,
    author: "Rahul",
    text: "This post is very helpful, thanks!",
    postTitle: "React Best Practices for 2026",
    date: "2026-05-12",
    flagged: false,
  },
  {
    id: 2,
    author: "Anita",
    text: "This is spam content, check it.",
    postTitle: "Mastering JavaScript Async/Await",
    date: "2026-05-13",
    flagged: true,
  },
  {
    id: 3,
    author: "Kiran",
    text: "Nice explanation of hooks!",
    postTitle: "React Best Practices for 2026",
    date: "2026-05-14",
    flagged: false,
  },
];

export default function CommentList() {
  const [comments, setComments] = useState(initialComments);

  const deleteComment = (id) => {
    setComments(comments.filter((c) => c.id !== id));
  };

  const warnUser = (id) => {
    alert("User has been warned (mock action)");
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        Comment Moderation
      </Typography>

      {comments.map((comment) => (
        <Card
          key={comment.id}
          sx={{
            mb: 2,
            borderLeft: comment.flagged ? "4px solid #EF4444" : "none",
          }}
        >
          <CardContent>

            {/* Header */}
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <PersonIcon fontSize="small" />
                <Typography fontWeight={600}>
                  {comment.author}
                </Typography>

                {comment.flagged && (
                  <Chip
                    icon={<WarningAmberIcon />}
                    label="Flagged"
                    size="small"
                    color="error"
                  />
                )}
              </Box>
            </Box>

            <Divider sx={{ my: 1 }} />

            {/* Comment Text */}
            <Typography sx={{ mb: 1 }}>
              {comment.text}
            </Typography>

            {/* Meta */}
            <Typography variant="body2" color="text.secondary">
              {comment.postTitle} • {comment.date}
            </Typography>

            {/* Actions */}
            <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
              <Button
                size="small"
                variant="outlined"
                color="warning"
                onClick={() => warnUser(comment.id)}
              >
                Warn User
              </Button>

              <Button
                size="small"
                variant="outlined"
                color="error"
                startIcon={<DeleteIcon />}
                onClick={() => deleteComment(comment.id)}
              >
                Delete
              </Button>
            </Box>

          </CardContent>
        </Card>
      ))}
    </Box>
  );
}