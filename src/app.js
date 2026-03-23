// src/app.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import employeeRoutes from './routes/employee.routes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/uploads', express.static('uploads'));
app.use('/employees', employeeRoutes);

app.get('/', (req, res) => {
    res.send('API running...');
});

app.listen(process.env.PORT, () => {
    console.log('Server running on port 5000');
});
