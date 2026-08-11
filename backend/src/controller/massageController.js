const db = require('../config/db');

const createMassage = (req, res) => {
    const { name, email, message } = req.body;


    if (!req.body.name || !req.body.email || !req.body.message) {
        return res.status(400).json({
            success: false,
            message: 'Name, email, and message are required fields',
        });
    }

    const query = 'INSERT INTO massages (name, email, message) VALUES (?, ?, ?)';

    db.query(query, [name, email, message], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Failed to create massage',
                error: err.message,
            });
        }

        res.status(201).json({
            success: true,
            message: 'Massage created successfully',
            data: {
                id: result.insertId,
                name,
                email,
                message,
            },
        });
    });
};



module.exports = {
    createMassage
};