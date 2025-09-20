const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { sendEmail } = require('./mailer'); 
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));


const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  age: {
    type: Number,
    min: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const User = mongoose.model('User', userSchema);


app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.post('/api/users', async (req, res) => {
  try {
    const { name, email, age } = req.body;

    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
    }

    const user = new User({
      name,
      email,
      age: age || null
    });

    const savedUser = await user.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.post('/api/send-users-email', async (req, res) => {
  try {
    const { email } = req.body;

   
    const users = await User.find().sort({ name: 1 });

    
    const usersHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333; text-align: center;">Список пользователей</h2>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <thead>
            <tr style="background-color: #f8f9fa;">
              <th style="border: 1px solid #ddd; padding: 12px; text-align: left;">Имя</th>
              <th style="border: 1px solid #ddd; padding: 12px; text-align: left;">Email</th>
              <th style="border: 1px solid #ddd; padding: 12px; text-align: left;">Возраст</th>
            </tr>
          </thead>
          <tbody>
            ${users.map(user => `
              <tr>
                <td style="border: 1px solid #ddd; padding: 12px;">${user.name}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${user.email}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${user.age || 'Не указан'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <p style="color: #666; text-align: center;">
          Всего пользователей: ${users.length}
        </p>
      </div>
    `;

    
    const mailOptions = {
      to: email,
      subject: 'Список пользователей',
      html: usersHtml
    };

    await sendEmail(mailOptions);

    res.json({ 
      success: true, 
      message: 'Письмо со списком пользователей отправлено',
      usersCount: users.length 
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});