const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Yêu cầu lấy cấu hình từ Environment Variables
const PORT = process.env.PORT || 3000;
const DB_URL = process.env.DB_URL;
const APP_NAME = process.env.APP_NAME || 'MyApp';

// Kết nối tới Database (MongoDB)
mongoose.connect(DB_URL)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('Lỗi kết nối DB:', err));

// Model thao tác Database
const UserSchema = new mongoose.Schema({ name: String, role: String });
const User = mongoose.model('User', UserSchema);



// 1. Health check
app.get('/health', (req, res) => {
    res.json({ status: "ok", app: APP_NAME });
});


app.get('/about', (req, res) => {
    res.json({
        "ho_ten": "Lê Kim Long", 
        "mssv": "2251220203",      
        "lop": "22CT1"          
    });
});

// 3. API GET & POST tương tác Database (không dùng dữ liệu hardcode)
app.get('/api/users', async (req, res) => {
    const users = await User.find();
    res.json(users);
});

app.post('/api/users', async (req, res) => {
    const newUser = new User(req.body);
    await newUser.save();
    res.json({ message: 'User created successfully', user: newUser });
});

// Chạy server
app.listen(PORT, () => {
    console.log(`${APP_NAME} đang chạy trên cổng ${PORT}`);
});
