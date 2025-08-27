import { useState } from "react";
import { TextField, Button, Paper, Typography, Stack, MenuItem } from "@mui/material";
import axios from "axios";
import { useAuth } from "../state/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("/auth/register", { name, email, password, role });
      login(res.data);
      nav("/");
    } catch (e) {
      setError(e.response?.data?.error || "Errore di registrazione");
    }
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 500, mx: "auto" }}>
      <Typography variant="h5" gutterBottom>Registrazione</Typography>
      <Stack component="form" onSubmit={handle} gap={2}>
        <TextField label="Nome" value={name} onChange={e => setName(e.target.value)} />
        <TextField label="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <TextField select label="Ruolo" value={role} onChange={e => setRole(e.target.value)}>
          <MenuItem value="user">Utente</MenuItem>
          <MenuItem value="owner">Proprietario fumetteria</MenuItem>
        </TextField>
        {error && <Typography color="error">{error}</Typography>}
        <Button type="submit" variant="contained">Crea account</Button>
      </Stack>
    </Paper>
  );
}
