import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";

export default function UserProfile({ user }) {
  // Sample user prop structure:
  // const user = {
  //   name: "Jane Doe",
  //   age: 32,
  //   location: "Oregon, USA",
  //   skills: ["Gardening", "Beekeeping", "Herbal Medicine"],
  //   intentions: ["Communal living", "Permaculture projects"],
  //   avatarUrl: "https://i.pravatar.cc/150?img=5"
  // }

  return (
    <Box
      sx={{
        maxWidth: 500,
        mx: "auto",
        mt: 4,
        p: 3,
        bgcolor: "white",
        borderRadius: 2,
        boxShadow: 3,
      }}
    >
      {/* Avatar and Name */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <Avatar
          src={user.avatarUrl}
          alt={user.name}
          sx={{ width: 80, height: 80, mr: 2 }}
        />
        <Box>
          <Typography variant="h5">{user.name}</Typography>
          <Typography variant="body2" color="textSecondary">
            {user.age} years old • {user.location}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Skills */}
      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        Skills:
      </Typography>
      <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
        {user.skills.map((skill, idx) => (
          <Chip key={idx} label={skill} color="success" />
        ))}
      </Stack>

      {/* Intentions */}
      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        Intentions:
      </Typography>
      <Stack direction="row" spacing={1} flexWrap="wrap">
        {user.intentions.map((intent, idx) => (
          <Chip key={idx} label={intent} variant="outlined" color="primary" />
        ))}
      </Stack>
    </Box>
  );
}
