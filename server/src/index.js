require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// --- Temporary Mock Storage (Supabase connection planned for later) ---
let posts = [
  {
    id: '1',
    title: 'Welcome to Dev Chronicles',
    content: 'This is a mock post stored in memory.',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Local Development Tip',
    content: 'You can now test frontend and backend without Supabase.',
    created_at: new Date().toISOString(),
  },
];

// Supabase Client (Commented out for local testing)
/*
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);
*/

// Health Check
app.get('/', (req, res) => {
  res.send('Server (Mock Mode) is running');
});

// --- Blog Posts API (Mock Implementation) ---

// GET All Posts
app.get('/api/posts', async (req, res) => {
  try {
    // Mock: Return local array
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET Single Post
app.get('/api/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const post = posts.find((p) => p.id === id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST Create Post
app.post('/api/posts', async (req, res) => {
  try {
    const { title, content } = req.body;
    const newPost = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      content,
      created_at: new Date().toISOString(),
    };
    posts.unshift(newPost); // Add to beginning
    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT Update Post
app.put('/api/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const index = posts.findIndex((p) => p.id === id);
    if (index === -1) return res.status(404).json({ error: 'Post not found' });

    posts[index] = { ...posts[index], title, content };
    res.json(posts[index]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE Post
app.delete('/api/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    posts = posts.filter((p) => p.id !== id);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
