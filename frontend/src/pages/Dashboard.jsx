import { useEffect, useState } from "react";
import { Card, CardContent, CardActions, Typography, Button, Chip, Stack } from "@mui/material";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("/posts").then(res => setPosts(res.data));
  }, []);

  return (
    <Stack gap={2}>
      {posts.map(p => (
        <Card key={p._id}>
          <CardContent>
            <Typography variant="h6">{p.title}</Typography>
            <Typography variant="body2" sx={{ whiteSpace: "pre-wrap", my: 1 }}>
              {p.body.length > 200 ? p.body.slice(0, 200) + "..." : p.body}
            </Typography>
            <Stack direction="row" gap={1} sx={{ my: 1 }}>
              {p.tags?.map((t, i) => <Chip key={i} label={t} />)}
            </Stack>
            <Typography variant="caption">di {p.author?.name} • {new Date(p.createdAt).toLocaleString()}</Typography>
          </CardContent>
          <CardActions>
            <Button component={Link} to={`/post/${p._id}`}>Apri</Button>
          </CardActions>
        </Card>
      ))}
      {posts.length === 0 && (
        <Typography>Nessun post ancora. Effettua il login e crea il primo!</Typography>
      )}
    </Stack>
  );
}
