const express = require('express');
const cors = require('cors');
const Datastore = require('nedb-promises');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const postsDB = Datastore.create({ filename: './database/posts.db', autoload: true });
const bookingsDB = Datastore.create({ filename: './database/bookings.db', autoload: true });

async function seedDatabase() {
  const count = await postsDB.count({});
  if (count === 0) {
    const defaultPosts = [
      {
        id: 1,
        title: "How to prepare for Google STEP internship in 2nd year?",
        author: "Rahul Srivastava (COE, 2028)",
        tag: "#Internships",
        likes: 12,
        comments: [
          {
            id: 101,
            author: "Aman Sharma (Google Alumni)",
            text: "Focus heavily on DSA (Trees, Graphs, DP) and maintain a good CGPA (above 8.5)."
          }
        ]
      },
      {
        id: 2,
        title: "Is it worth joining ECE at NSUT if interest is in coding?",
        author: "Ishita Jain (Aspirant)",
        tag: "#CollegeLife",
        likes: 8,
        comments: [
          {
            id: 102,
            author: "Riya Verma (Microsoft Alumni)",
            text: "Yes! Most tech companies open for ECE at NSUT. Just manage your time well for coding."
          }
        ]
      }
    ];
    await postsDB.insert(defaultPosts);
    console.log("Database seeded with default NSUT posts.");
  }
}
seedDatabase();

app.get('/', (req, res) => {
  res.send('NSUT Alumni Portal Backend is Live!');
});

app.get('/api/posts', async (req, res) => {
  try {
    const posts = await postsDB.find({});
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/posts', async (req, res) => {
  try {
    const newPost = req.body;
    const savedPost = await postsDB.insert(newPost);
    res.status(201).json(savedPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/posts/:id/comment', async (req, res) => {
  try {
    const postId = parseInt(req.params.id);
    const newComment = req.body;
    await postsDB.update({ id: postId }, { $push: { comments: newComment } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await bookingsDB.find({});
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/bookings', async (req, res) => {
  try {
    const newBooking = req.body;
    const savedBooking = await bookingsDB.insert(newBooking);
    res.status(201).json(savedBooking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running smoothly on port: ${PORT}`);
  console.log('Local file database initialized successfully.');
});