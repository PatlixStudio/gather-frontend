import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import LoginIcon from "@mui/icons-material/Login";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar position="fixed">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        {/* Logo / Title */}
        <Typography variant="h6" component="div" sx={{ textAlign: "left" }}>
          🌱 Gather2Gether
        </Typography>

        {/* Desktop Buttons */}
        <Box sx={{ display: { xs: "none", sm: "block" } }}>
          <Button color="inherit" startIcon={<LoginIcon />} component={Link} to="/">Login</Button>
          <Button color="inherit" startIcon={<HowToRegIcon />} component={Link} to="/register"> Register</Button>
        </Box>

        {/* Mobile Hamburger */}
        <Box sx={{ display: { xs: "block", sm: "none" } }}>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={handleMenu}
          >
            <MenuIcon />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            <MenuItem onClick={handleClose} component={Link} to="/">Login</MenuItem>
            <MenuItem onClick={handleClose} component={Link} to="/register">Register</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
