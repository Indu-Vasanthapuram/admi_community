import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Chip,
} from "@mui/material";

const initialPosts = [
  { id: 1, title: "React Tips", author: "John", featured: true },
  { id: 2, title: "Node Best Practices", author: "Sara", featured: false },
];

const announcementsData = [
  { id: 1, title: "New Rules", message: "Be respectful", active: true },
];

export default function EngagementPanel() {
  const [posts, setPosts] = useState(initialPosts);
  const [announcements, setAnnouncements] = useState(announcementsData);

  const toggleFeature = (id) => {
    setPosts(
      posts.map((p) =>
        p.id === id ? { ...p, featured: !p.featured } : p
      )
    );
  };

  const toggleAnnouncement = (id) => {
    setAnnouncements(
      announcements.map((a) =>
        a.id === id ? { ...a, active: !a.active } : a
      )
    );
  };

  return (
    <Box>

      {/* Featured */}
      <Typography variant="h6" sx={{ mb: 2 }}>
        Featured Discussions
      </Typography>

      {posts.map((p) => (
        <Card key={p.id} sx={{ mb: 1 }}>
          <CardContent sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box>
              <Typography fontWeight={600}>{p.title}</Typography>
              <Typography variant="body2">{p.author}</Typography>
            </Box>

            <Button
              variant={p.featured ? "contained" : "outlined"}
              onClick={() => toggleFeature(p.id)}
            >
              {p.featured ? "Featured" : "Highlight"}
            </Button>
          </CardContent>
        </Card>
      ))}

      {/* Announcements */}
      <Typography variant="h6" sx={{ mt: 3, mb: 2 }}>
        Announcements
      </Typography>

      {announcements.map((a) => (
        <Card key={a.id} sx={{ mb: 1 }}>
          <CardContent>
            <Typography fontWeight={600}>{a.title}</Typography>
            <Typography variant="body2">{a.message}</Typography>

            <Chip
              label={a.active ? "Active" : "Inactive"}
              color={a.active ? "success" : "default"}
              sx={{ mt: 1 }}
            />

            <Box sx={{ mt: 1 }}>
              <Button
                size="small"
                onClick={() => toggleAnnouncement(a.id)}
              >
                {a.active ? "Deactivate" : "Activate"}
              </Button>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}