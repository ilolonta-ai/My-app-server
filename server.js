const express = require('express');
const app = express();
app.use(express.json());

app.post('/api/data', (req, res) => {
  console.log("APP SEND:", req.body);
  res.json({ message: "I receive am!" });
});

app.get('/', (req, res) => {
  res.send("Server dey work!");
});

app.listen(10000, () => console.log("Server don start"));
