const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
if (!process.env.MONGO_URI) {
	console.warn('Warning: process.env.MONGO_URI is not defined. Check backend/.env path and variable name.');
}
connectDB();

app.use(cors()); 
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
