import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function TopBar({ currentUser, setCurrentUser }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:8081/admin/logout", {
        method: "POST",
        credentials: "include",
      });
      setCurrentUser(null);
      navigate("/login");
    } catch (err) {
      alert("Logout failed");
    }
  };

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6">Tung Lam</Typography>

        {currentUser ? (
          <div>
            <Typography variant="body1" component="span" sx={{ mr: 2 }}>
              Hi {currentUser.first_name}
            </Typography>

            <Button
              color="inherit"
              onClick={() => navigate("/add-photo")}
              sx={{ mr: 1 }}
            >
              Add Photo
            </Button>

            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        ) : (
          <Typography variant="body1">Please Login</Typography>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
