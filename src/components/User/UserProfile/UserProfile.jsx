import React from "react";
import {
  Box,
  Avatar,
  Typography,
  Paper,
  Stack,
  Chip,
  Grid,
  TextField,
  Button,
} from "@mui/material";

export default function UserProfile({ user }) {
  const defaultUser = {
    name: "Jane Doe",
    age: 32,
    location: "Oregon, USA",
    about:
      "Hi! I’m Jane. I love gardening, permaculture, and living in community with like-minded people.",
    skills: ["Gardening", "Beekeeping", "Herbal Medicine"],
    intentions: ["Communal living", "Permaculture projects"],
    avatarUrl: "https://i.pravatar.cc/150?img=5",
    coverUrl:
      "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?w=400",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400",
      "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=400",
    ],
  };

  const currentUser = user || defaultUser;

  return (
    <Box sx={{ width: "100%", bgcolor: "#f0f2f5" }}>
      {/* Cover + Avatar */}
      <Box sx={{ position: "relative", height: 300 }}>
        <Box
          sx={{
            width: "100%",
            height: "100%",
            backgroundImage: `url(${currentUser.coverUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <Avatar
          src={currentUser.avatarUrl}
          alt={currentUser.name}
          sx={{
            width: 128,
            height: 128,
            position: "absolute",
            bottom: -64,
            left: 40,
            border: "4px solid white",
          }}
        />
        <Box sx={{ position: "absolute", bottom: 20, left: 180 }}>
          <Typography
            variant="h4"
            color="white"
            sx={{ textShadow: "0 0 5px rgba(0,0,0,0.7)" }}
          >
            {currentUser.name}
          </Typography>
          <Typography
            variant="subtitle1"
            color="white"
            sx={{ textShadow: "0 0 5px rgba(0,0,0,0.7)" }}
          >
            {currentUser.age} • {currentUser.location}
          </Typography>
        </Box>
      </Box>

      {/* Main content */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          mt: 10,
          px: 3,
          gap: 3,
        }}
      >
        {/* Left Sidebar */}
        <Box
          sx={{
            flex: "0 0 400px",
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          {/* About Me */}
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" mb={1}>
              About Me
            </Typography>
            <Typography variant="body2">{currentUser.about}</Typography>

            <Typography variant="subtitle2" mt={2} mb={1}>
              Skills
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" >
              {currentUser.skills.map((skill, idx) => (
                <Chip
                  key={idx}
                  label={skill}
                  color="success"
                  size="small"
                />
              ))}
            </Stack>

            <Typography variant="subtitle2" mt={2} mb={1}>
              Intentions
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {currentUser.intentions.map((intent, idx) => (
                <Chip
                  key={idx}
                  label={intent}
                  color="primary"
                  variant="outlined"
                  size="small"
                />
              ))}
            </Stack>
          </Paper>

          {/* Gallery */}
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" mb={2}>
              Gallery
            </Typography>
            <Grid container spacing={1}>
              {currentUser.gallery.map((img, idx) => (
                <Grid item xs={6} key={idx}>
                  <Box
                    component="img"
                    src={img}
                    alt={`Gallery ${idx}`}
                    sx={{
                      width: "100%",
                      height: 100,
                      objectFit: "cover",
                      borderRadius: 1,
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Box>

        {/* Right Main Column */}
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
          {/* Create Post */}
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" mb={2}>
              Create Post
            </Typography>
            <TextField
              fullWidth
              multiline
              minRows={3}
              placeholder="What's on your mind?"
              variant="outlined"
            />
            <Button variant="contained" color="primary" sx={{ mt: 2 }}>
              Post
            </Button>
          </Paper>

          {/* Posts Feed */}
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" mb={2}>
              Posts
            </Typography>
            <Typography variant="body2" color="textSecondary">
              No posts yet...
            </Typography>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}
