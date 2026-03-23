import prisma from '../prisma/client.js';

export const getEmployees = async (req, res) => {
    const { search = '', page = 1, limit = 5 } = req.query;

    const skip = (page - 1) * limit;

    const data = await prisma.employee.findMany({
        where: {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        },
        skip: Number(skip),
        take: Number(limit),
    });

    const total = await prisma.employee.count();

    res.json({
        data,
        total,
        page: Number(page),
        totalPages: Math.ceil(total / limit),
    });
};

export const createEmployee = async (req, res) => {
    const { name, email, position, salary } = req.body;

    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const emp = await prisma.employee.create({
        data: {
            name,
            email,
            position,
            salary: Number(salary),
            image,
        },
    });

    res.json(emp);
};

export const getEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;

        const emp = await prisma.employee.findUnique({
            where: {
                id: Number(id),
            },
        });

        if (!emp) {
            return res.status(404).json({ message: 'Employee not found' });
        }

        res.json(emp);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const updateEmployee = async (req, res) => {
    try {
        const { name, salary } = req.body;

        const image = req.file ? `/uploads/${req.file.filename}` : undefined;

        const emp = await prisma.employee.update({
            where: { id: Number(req.params.id) },
            data: {
                name,
                salary: salary ? Number(salary) : undefined,
                ...(image && { image }),
            },
        });

        res.json(emp);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const deleteEmployee = async (req, res) => {
    await prisma.employee.delete({
        where: { id: Number(req.params.id) },
    });

    res.json({ message: 'Deleted' });
};
