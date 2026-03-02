import express from 'express';

const app = express();
app.get('/', (req, res) => {
  res.send('Hello World!   updated ');``
});
app.listen(5000, () => {
  console.log('app is running ' + 5000);
});