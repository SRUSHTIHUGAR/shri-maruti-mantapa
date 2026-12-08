const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(()=> console.log('MongoDB connected'))
  .catch(err => console.log(err));

const Booking = mongoose.model('Booking', new mongoose.Schema({
  name: String,
  phone: String,
  date: String,
  service: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
}));

app.post('/api/bookings', async (req, res) => {
  try {
    const b = new Booking(req.body);
    await b.save();
    res.json({ success: true });
  } catch(e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

app.get('/', (req, res) => res.send('Maruti Backend Live!'));

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log('Server on ' + PORT));
