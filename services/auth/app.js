const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());
const SECRET = process.env.JWT_SECRET || 'demo-secret';

app.post('/login', (req,res)=>{
  const { username } = req.body;
  const token = jwt.sign({ username }, SECRET, { expiresIn: '8h' });
  res.json({ token });
});

app.listen(8081, ()=>console.log('auth running on 8081'));
