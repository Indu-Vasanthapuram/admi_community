import React, { useState } from "react";
import {
  Card,
  CardContent,
  Box,
  Typography,
  Button,
  Grid,
  IconButton,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CategoryDialog from "./CategoryDialog";

const initialCategories = [
  { id: 1, name: "Java", description: "Java discussions", posts: 120 },
  { id: 2, name: "Python", description: "Python help & tutorials", posts: 200 },
  { id: 3, name: "Web Dev", description: "Frontend/backend topics", posts: 340 },
];

export default function CategoryGrid() {
  const [categories, setCategories] = useState(initialCategories);
  const [open, setOpen] = useState(false);

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h6">Community Categories</Typography>

        <Button variant="contained" onClick={() => setOpen(true)}>
          Add Category
        </Button>
      </Box>

      <Grid container spacing={2}>
        {categories.map((cat) => (
          <Grid item xs={12} md={4} key={cat.id}>
            <Card>
              <CardContent>

                {/* Badge */}
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: "#3B82F6",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 1,
                    mb: 1,
                    fontWeight: "bold",
                  }}
                >
                  {cat.name[0]}
                </Box>

                <Typography fontWeight={600}>
                  {cat.name}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  {cat.description}
                </Typography>

                <Typography sx={{ mt: 1 }}>
                  Posts: {cat.posts}
                </Typography>

                {/* Actions */}
                <Box sx={{ mt: 1 }}>
                  <IconButton>
                    <EditIcon />
                  </IconButton>
                  <IconButton>
                    <VisibilityIcon />
                  </IconButton>
                  <IconButton color="error">
                    <DeleteIcon />
                  </IconButton>
                </Box>

              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <CategoryDialog open={open} setOpen={setOpen} />
    </Box>
  );
}