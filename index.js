const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.post('/', (req, res) => {
  console.log('Received data:', req.body);
  res.status(200).send('OK');
});

app.listen(port, () => {
  console.log(`Ecowitt HTTP Proxy listening on port ${port}`);
});
