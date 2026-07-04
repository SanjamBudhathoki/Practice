import { Box, Typography } from "@mui/material";
import React from "react";
import RegisterForm from "../component/RegisterForm";
import { Link } from "react-router-dom";

const Register = () => {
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
        <Typography variant="h3" sx={{ color: "grey", marginBottom: "2rem" }}>
          Register
        </Typography>
        <RegisterForm />
        <Link to="/login"> Already Have A account.Login in</Link>
      </Box>
    </Box>
  );
};

export default Register;
