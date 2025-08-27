import { useState } from "react";
import { TextField, Button, Paper, Typography, Stack } from "@mui/material";
import axios from "axios";
import { useAuth } from "../state/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("/auth/login", { email, password });
      login(res.data);
      nav("/");
    } catch (e) {
      setError(e.response?.data?.error || "Errore di login");
    }
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 420, mx: "auto" }}>
      <Typography variant="h5" gutterBottom>Login</Typography>
      <Stack component="form" onSubmit={handle} gap={2}>
        <TextField label="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <Typography color="error">{error}</Typography>}
        <Button type="submit" variant="contained">Entra</Button>
      </Stack>
    </Paper>
  );
}
