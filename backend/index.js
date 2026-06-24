const express = require('express'); 
const cors = require('cors');
const app = express();
const PORT = 3000;
const connectDB = require('./config/db');
const registrationRoute = require('./routes/registrationRoute');
app.use(express.json());
app.use(cors());
connectDB();

app.use('/api/v1/registration', registrationRoute);

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});