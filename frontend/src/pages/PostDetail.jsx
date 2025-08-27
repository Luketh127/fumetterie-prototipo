import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Typography, Paper, Stack, TextField, Button, Divider } from "@mui/material";
import axios from "axios";
import { io } from "socket.io-client";
import { useAuth } from "../state/AuthContext.jsx";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const { user, token } = useAuth();

  useEffect(() => {
    axios.get(`/posts/${id}`).then(res => setPost(res.data));
    axios.get(`/comments/post/${id}`).then(res => setComments(res.data));
  }, [id]);

  useEffect(() => {
    const socket = io(API, { auth: { token } });
    socket.emit("joinPost", id);
    socket.on("comment:new", (payload) => {
      if (payload.postId === id) {
        setComments(prev => [...prev, payload.comment]);
      }
    });
    return () => {
      socket.emit("leavePost", id);
      socket.disconnect();
    };
  }, [id, token]);

  const sendComment = async () => {
    if (!text.trim()) return;
    const res = await axios.post(`/comments/post/${id}`, { text });
    setComments((prev) => [...prev, res.data]);
    setText("");
  };

  if (!post) return <Typography>Caricamento...</Typography>;

  return (
    <Stack gap={2}>
      <Paper sx={{ p: 2 }}>
        <Typography variant="h5">{post.title}</Typography>
        <Typography variant="caption">di {post.author?.name} • {new Date(post.createdAt).toLocaleString()}</Typography>
        <Divider sx={{ my: 2 }} />
        <Typography sx={{ whiteSpace: "pre-wrap" }}>{post.body}</Typography>
      </Paper>

      <Paper sx={{ p: 2 }}>
        <Typography variant="h6">Commenti</Typography>
        <Stack gap={1} sx={{ my: 2 }}>
          {comments.map(c => (
            <Paper key={c._id} sx={{ p: 1 }}>
              <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>{c.text}</Typography>
              <Typography variant="caption">by {c.author?.name} • {new Date(c.createdAt).toLocaleString()}</Typography>
            </Paper>
          ))}
          {comments.length === 0 && <Typography>Nessun commento ancora.</Typography>}
        </Stack>
        {user ? (
          <Stack direction="row" gap={1}>
            <TextField fullWidth placeholder="Scrivi un commento..." value={text} onChange={e => setText(e.target.value)} />
            <Button variant="contained" onClick={sendComment}>Invia</Button>
          </Stack>
        ) : (
          <Typography>Effettua il login per commentare.</Typography>
        )}
      </Paper>
    </Stack>
  );
}
