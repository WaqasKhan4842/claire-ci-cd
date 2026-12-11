

import express from 'express';

const app = express();

app.get('/', (req, res) => {
  res.send('Hello Claire :), I hope you are doing well !!!!!!!!!!!!!!!!!!!!!!!!');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000!!!!, Hello World');
});

export default app;