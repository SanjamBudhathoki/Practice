import { Box, Typography } from "@mui/material";
import React from "react";
import LoginForm from "../component/LoginForm";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Box
        sx={{
          width: "500px",
          borderRadius: "10px",
          padding: "2rem",
          backgroundColor: "#ffffff",
          boxShadow: "0px 0px 20px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Typography variant="h3" sx={{ color: "Blue", marginBottom: "2rem" }}>
          Login
        </Typography>
        <LoginForm />
        <Link to="/register">New here? Register</Link>
      </Box>
    </Box>
  );
};

export default Login;
