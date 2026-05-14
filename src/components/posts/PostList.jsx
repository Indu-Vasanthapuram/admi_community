import React from "react";
import { Card, CardContent, Box, Typography, Button } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import PushPinIcon from "@mui/icons-material/PushPin";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import DeleteIcon from "@mui/icons-material/Delete";

const posts = [
  {
    id: 1,
    title: "React Best Practices for 2026",
    author: "John Doe",
    likes: 120,
    comments: 45,
    date: "2026-05-10",
    category: "Web Dev",
    pinned: true,
  },
  {
    id: 2,
    title: "Mastering JavaScript Async/Await",
    author: "Sara Lee",
    likes: 95,
    comments: 30,
    date: "2026-05-12",
    category: "JavaScript",
    pinned: false,
  },
];

export default function PostList() {
  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        Manage Community Posts
      </Typography>

      {posts.map((post) => (
        <Card key={post.id} sx={{ mb: 2, p: 2 }}>
          <CardContent>

            {/* Badges */}
            <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
              {post.pinned && (
                <Button size="small" variant="contained" startIcon={<PushPinIcon />}>
                  Pinned
                </Button>
              )}

              <Button size="small" variant="outlined">
                {post.category}
              </Button>
            </Box>

            {/* Title */}
            <Typography variant="h6">{post.title}</Typography>

            {/* Meta */}
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {post.author} • {post.likes} likes • {post.comments} comments • {post.date}
            </Typography>

            {/* Actions */}
            <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
              <Button size="small" startIcon={<PushPinIcon />}>
                Pin
              </Button>
              <Button size="small" startIcon={<VisibilityOffIcon />}>
                Hide
              </Button>
              <Button size="small" color="error" startIcon={<DeleteIcon />}>
                Delete
              </Button>
              <Button size="small">
                <MoreVertIcon />
              </Button>
            </Box>

          </CardContent>
        </Card>
      ))}
    </Box>
  );
}