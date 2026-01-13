const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use('/public', express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.render('login', { errors: {}, values: {}, message: null });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const errors = {};

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = 'Email không hợp lệ';
  }
  if (!password || password.length < 6) {
    errors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
  }

  if (Object.keys(errors).length) {
    return res.render('login', { errors, values: { email }, message: null });
  }

  // Mô phỏng đăng nhập thành công
  res.render('login', { errors: {}, values: {}, message: 'Đăng nhập thành công!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
