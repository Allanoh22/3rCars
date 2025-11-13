const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb+srv://allanogollo981_db_user:vDddVLvtKlMKPWon@cluster0.ng0o4wa.mongodb.net/?appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.get('/', (req, res) => res.send('API Running'));

app.listen(5000, () => console.log('Server started on port 5000'));

const userRoutes = require('./routes/users');
const carRoutes = require('./routes/cars');
const commentRoutes = require('./routes/comments');

app.use('/api/users', userRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/comments', commentRoutes);