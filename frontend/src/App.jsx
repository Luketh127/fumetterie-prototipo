import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import { Container, AppBar, Toolbar, Typography, Button } from "@mui/material";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import PostDetail from "./pages/PostDetail.jsx";
import NewPost from "./pages/NewPost.jsx";
import { useAuth } from "./state/AuthContext.jsx";

export default function App() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <>
      <AppBar position="static">
        <Toolbar sx={{ gap: 2 }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>Fumetterie</Link>
          </Typography>
          {user ? (
            <>
              <Typography variant="body1">Ciao, {user.name} ({user.role})</Typography>
              {user.role === "owner" && (
                <Button color="inherit" onClick={() => nav("/new")}>Nuovo Post</Button>
              )}
              <Button color="inherit" onClick={logout}>Logout</Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login">Login</Button>
              <Button color="inherit" component={Link} to="/register">Registrati</Button>
            </>
          )}
        </Toolbar>
      </AppBar>
      <Container sx={{ my: 3 }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/new" element={user?.role === "owner" ? <NewPost /> : <Navigate to="/" />} />
        </Routes>
      </Container>
    </>
  );
}
