// src/routes/employee.routes.js
import express from 'express';
import {
    getEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee,
    getEmployeeById,
} from '../controllers/employee.controller.js';
import { upload } from '../middlewares/upload.js';

const router = express.Router();

router.get('/', getEmployees);
router.post('/', upload.single('image'), createEmployee);
router.get('/:id', getEmployeeById);
router.put('/:id', upload.single('image'), updateEmployee);
router.delete('/:id', deleteEmployee);

export default router;
