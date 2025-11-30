const express = require('express');
const movieRoutes = require('./v1/routes/movieRoutes.js');

const app = express();
const cors = require('cors');


app.use(express.json());
app.use(cors());


app.use('/api/v1/movies', movieRoutes);




app.listen(3000, () => {
  console.log('Server is running on port 3000');
});