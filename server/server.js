const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const dbURI = process.env.MONGO_URI || 'mongodb://localhost:27017/gutech';

mongoose.connect(dbURI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log('MongoDB connection error:', err));

require('./services/socialAutomation');

// Routes
app.use('/api/chatbot', require('./routes/chatbot'));
app.use('/api/programs', require('./routes/programs'));
app.use('/api/inquiries', require('./routes/inquiries'));
app.use('/api/news', require('./routes/news'));
app.use('/api/vacancies', require('./routes/vacancies'));
app.use('/api/faculty', require('./routes/faculty'));
app.use('/api/fees', require('./routes/fees'));
app.use('/api/social-sync', require('./routes/socialSync'));

app.get('/', (req, res) => {
    res.json({ message: 'GUTECH API is running' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
