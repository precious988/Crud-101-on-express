const express = require('express');
const PORT = 1946;

const app = express();

const router = require('./route/route');

app.use(express.json()) ;
app.use(router);



app.listen(PORT, () => {
  console.log(`Server is listening on PORT: ${PORT}`);
  
})