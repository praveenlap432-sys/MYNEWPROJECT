const User = require('../models/models');

// POST - Register User
const registerUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const newUser = new User({
      email,
      password
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
      user: newUser
    });

  } catch (error) {
    res.status(500).json({
      message: "Error registering user",
      error: error.message
    });
  }
};


// GET - Get All Users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json(users);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching users",
      error: error.message
    });
  }
};


module.exports = {
  registerUser,
  getAllUsers
};
