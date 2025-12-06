import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ======================= GET USER =======================
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({
      $or: [
        { isDeleted: false },
        { isDeleted: { $exists: false } }
      ]
    }).select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
};




// ======================= REGISTER USER =======================
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    // Check for missing fields
    if (!name || !email || !password || !confirmPassword) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required." });
    }

    // Password match check
    if (password !== confirmPassword) {
      return res
        .status(400)
        .json({ success: false, message: "Passwords do not match." });
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res
        .status(400)
        .json({ success: false, message: "Email already registered." });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully!",
    });
  } catch (error) {
    console.error("Registration Error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error during registration." });
  }
};

// ======================= LOGIN USER =======================
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check for missing fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please enter both email and password.",
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials." });
    }

    if (existingUser.isBanned) {
      return res.status(403).json({
        success: false,
        message: "Your account has been banned. Contact support.",
      });
    }

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password
    );
    if (!isPasswordValid) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials." });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: existingUser._id, email: existingUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      success: true,
      message: "Login successful!",
      token,
      user: {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error during login." });
  }
};

// ======================= DELETE USER =======================
export const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    await User.findByIdAndDelete(userId);

    res.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error deleting user" });
  }
};

// ======================= MOVE USER TO TRASH ======================= For Admin Panel
export const moveToTrash = async (req, res) => {
  try {
    const userId = req.params.id;

    await User.findByIdAndUpdate(userId, {
      isBanned: true,
      isDeleted: true,
    });

    res.json({ success: true, message: "User moved to trash" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error moving user" });
  }
};

//For Admin Trash Bin
export const getTrashUsers = async (req, res) => {
  try {
    const trashUsers = await User.find({ isBanned: true }).select("-password");
    res.json(trashUsers);
  } catch (error) {
    res.status(500).json({ message: "Error loading trash users" });
  }
};

// ======================= UNBAN USER ======================= For Admin Panel
export const unbanUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    await User.findByIdAndUpdate(userId, {
      isBanned: false,
      isDeleted: false,
    });

    res.json({ success: true, message: "User unbanned successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error unbanning user" });
  }
};
