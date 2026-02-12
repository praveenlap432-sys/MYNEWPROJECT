const express = require('express');
const router = express.Router();

const { registerUser, getAllUsers } = require('../Controllers/LoginController');

// POST
router.post('/register', registerUser);

// GET
router.get('/users', getAllUsers);

module.exports = router;
