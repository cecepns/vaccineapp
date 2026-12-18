const express = require('express')
const mysql = require('mysql2/promise')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
require('dotenv').config()

const app = express.Router()

// ========= PATIENST APP API ==============
// Database connection live
const pool = mysql.createPool({
    host: "localhost",
    user: "kinq6231_vaccination",
    password: "kinq6231_vaccination",
    database: "kinq6231_vaccination",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Generate unique slug (Format: E<YY>-00XXXXXXX, e.g. E26-001225164)
const generateUniqueSlug = async (vaccineDate) => {
    let yearSuffix = new Date().getFullYear().toString().slice(-2);
    if (vaccineDate) {
        const parsed = new Date(vaccineDate);
        if (!Number.isNaN(parsed.getTime())) {
            yearSuffix = parsed.getFullYear().toString().slice(-2);
        }
    }

    let slug;
    let isUnique = false;

    while (!isUnique) {
        const randomNum = Math.floor(100000 + Math.random() * 9899999)
            .toString()
            .padStart(9, '0');
        slug = `E${yearSuffix}-${randomNum}`;

        // Check if slug exists in database
        const [rows] = await pool.execute(
            'SELECT id FROM patients WHERE slug = ?',
            [slug]
        );

        if (rows.length === 0) {
            isUnique = true;
        }
    }

    return slug;
};

// Authentication middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ message: 'Access denied' });

    jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret', (err, user) => {
        if (err) return res.status(403).json({ message: 'Invalid token' });
        req.user = user;
        next();
    });
};

// Login route
app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        const [rows] = await pool.execute(
            'SELECT * FROM admins WHERE username = ?',
            [username]
        );

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const admin = rows[0];
        const validPassword = await bcrypt.compare(password, admin.password);

        if (!validPassword) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: admin.id, username: admin.username },
            process.env.JWT_SECRET || 'your_jwt_secret',
            { expiresIn: '1h' }
        );

        res.status(200).json({
            token,
            admin: {
                id: admin.id,
                username: admin.username
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Create new patient
app.post('/', authenticateToken, async (req, res) => {
    try {
        const {
            name,
            address,
            birth_date,
            sex,
            nationality,
            national_id,
            doctor_name,
            vaccine_type,
            vaccine_date,
            valid_until,
            administration_location,
            vaccine_batch_number,
            disease_targeted,
            disease_date,
            manufacture_brand_batch,
            next_booster_date,
            official_stamp_signature
        } = req.body;

        const slug = await generateUniqueSlug(vaccine_date);

        const [result] = await pool.execute(
            `INSERT INTO patients 
       (name, address, birth_date, sex, nationality, national_id, doctor_name, vaccine_type, vaccine_date, valid_until, administration_location, vaccine_batch_number, disease_targeted, disease_date, manufacture_brand_batch, next_booster_date, official_stamp_signature, slug)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, address, birth_date, sex, nationality, national_id, doctor_name, vaccine_type, vaccine_date, valid_until, administration_location, vaccine_batch_number, disease_targeted, disease_date, manufacture_brand_batch, next_booster_date, official_stamp_signature, slug]
        );

        res.status(201).json({
            id: result.insertId,
            slug,
            message: 'Patient record created successfully'
        });
    } catch (error) {
        console.error('Error creating patient:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get all patients with pagination
app.get('/', authenticateToken, async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        // Get total count
        const [countResult] = await pool.execute('SELECT COUNT(*) as total FROM patients');
        const total = countResult[0].total;

        // Get paginated data
        const [rows] = await pool.execute(
            'SELECT * FROM patients ORDER BY created_at DESC LIMIT ? OFFSET ?',
            [limit, offset]
        );

        res.status(200).json({
            patients: rows,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                totalRecords: total,
                recordsPerPage: limit,
                hasNextPage: page < Math.ceil(total / limit),
                hasPrevPage: page > 1
            }
        });
    } catch (error) {
        console.error('Error fetching patients:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: "ok" });
});

// Get patient by slug (public route)
app.get('/:slug', async (req, res) => {
    try {
        const { slug } = req.params;

        const [rows] = await pool.execute(
            'SELECT * FROM patients WHERE slug = ?',
            [slug]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Patient not found' });
        }

        res.status(200).json(rows[0]);
    } catch (error) {
        console.error('Error fetching patient:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update patient
app.put('/:slug', authenticateToken, async (req, res) => {
    try {
        const { slug } = req.params;
        const {
            name,
            address,
            birth_date,
            sex,
            nationality,
            national_id,
            doctor_name,
            vaccine_type,
            vaccine_date,
            valid_until,
            administration_location,
            vaccine_batch_number,
            disease_targeted,
            disease_date,
            manufacture_brand_batch,
            next_booster_date,
            official_stamp_signature
        } = req.body;

        await pool.execute(
            `UPDATE patients 
       SET name = ?, address = ?, birth_date = ?, sex = ?, nationality = ?, national_id = ?, doctor_name = ?, vaccine_type = ?, 
       vaccine_date = ?, valid_until = ?, administration_location = ?, vaccine_batch_number = ?, disease_targeted = ?, disease_date = ?, manufacture_brand_batch = ?, next_booster_date = ?, official_stamp_signature = ?
       WHERE slug = ?`,
            [name, address, birth_date, sex, nationality, national_id, doctor_name, vaccine_type, vaccine_date, valid_until, administration_location, vaccine_batch_number, disease_targeted, disease_date, manufacture_brand_batch, next_booster_date, official_stamp_signature, slug]
        );

        res.status(200).json({ message: 'Patient updated successfully' });
    } catch (error) {
        console.error('Error updating patient:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete patient
app.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;

        await pool.execute('DELETE FROM patients WHERE id = ?', [id]);

        res.status(200).json({ message: 'Patient deleted successfully' });
    } catch (error) {
        console.error('Error deleting patient:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// ========= END PATIENST APP API ==============

module.exports = app;
