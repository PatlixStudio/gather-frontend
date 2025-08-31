import React, { useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Avatar,
  Stack,
} from "@mui/material";

// Sample users/families data
const sampleFamilies = [
  {
    id: 1,
    name: "Family A",
    members: 4,
    location: "Oregon, USA",
    avatarUrl: "https://i.pravatar.cc/150?img=12",
    coverUrl: "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Couple Z",
    members: 2,
    location: "California, USA",
    avatarUrl: "https://i.pravatar.cc/150?img=32",
    coverUrl: "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?w=800",
  },
  {
    id: 3,
    name: "Family F",
    members: 3,
    location: "Texas, USA",
    avatarUrl: "https://i.pravatar.cc/150?img=45",
    coverUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
  },
  {
    id: 4,
    name: "Single X",
    members: 1,
    location: "New York, USA",
    avatarUrl: "https://i.pravatar.cc/150?img=60",
    coverUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
  },
];

export default function Discover() {
  const [families, setFamilies] = useState(sampleFamilies);

  return (
    <Box sx={{ width: "100%", p: 3, display: "flex", flexDirection:"column", justifyContent: "flex-start", alignItems: "flex-start" }}>
      <Typography variant="h4" mb={3}>
        Discover Families & Community Members
      </Typography>

      <Grid container spacing={3}>
        {families.map((family) => (
          <Grid item xs={12} sm={6} md={4} key={family.id}>
            <Card sx={{ cursor: "pointer", height: "100%" }}>
              <CardMedia
                component="img"
                height="140"
                image={family.coverUrl}
                alt={family.name}
              />
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center" mb={1}>
                  <Avatar src={family.avatarUrl} alt={family.name} />
                  <Typography variant="h6">{family.name}</Typography>
                </Stack>
                <Typography variant="body2" color="textSecondary">
                  Members: {family.members}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Location: {family.location}
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  Connect
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
