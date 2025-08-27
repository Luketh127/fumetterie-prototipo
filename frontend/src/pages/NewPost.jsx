import { useState } from "react";
import { Paper, Stack, TextField, Button, Typography } from "@mui/material";
import axios from "axios";

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const [message, setMessage] = useState("");

  const create = async (e) => {
    e.preventDefault();
    setMessage("");
    const payload = { title, body, tags: tags.split(",").map(s => s.trim()).filter(Boolean) };
    try {
      const res = await axios.post("/posts", payload);
      setMessage("Post creato!");
      setTitle(""); setBody(""); setTags("");
    } catch (e) {
      setMessage(e.response?.data?.error || "Errore nella creazione");
    }
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 700, mx: "auto" }} component="form" onSubmit={create}>
      <Typography variant="h5" gutterBottom>Nuovo Post</Typography>
      <Stack gap={2}>
        <TextField label="Titolo" value={title} onChange={e => setTitle(e.target.value)} />
        <TextField label="Contenuto" value={body} onChange={e => setBody(e.target.value)} multiline minRows={6} />
        <TextField label="Tag (separati da virgola)" value={tags} onChange={e => setTags(e.target.value)} />
        <Button type="submit" variant="contained">Pubblica</Button>
        {message && <Typography>{message}</Typography>}
      </Stack>
    </Paper>
  );
}
