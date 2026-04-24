const bcrypt = require("bcryptjs");
const organizationModel = require("../models/organizationModel");
const userModel = require("../models/userModel");
const { generateToken } = require("../utils/jwt");

const register = async (req, res, next) => {
  try {
    const { name, email, password, role, organizationName } = req.body;
    if (!name || !email || !password || !organizationName) {
      return res.status(400).json({ message: "name, email, password, and organizationName are required" });
    }

    const existingUser = await userModel.findByEmail(email);
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    let organization = await organizationModel.findByName(organizationName);
    if (!organization) {
      organization = await organizationModel.create(organizationName);
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const userRole = role === "admin" ? "admin" : "member";
    const userId = await userModel.create({
      name,
      email,
      passwordHash,
      role: userRole,
      organizationId: organization.id
    });

    const user = {
      id: userId,
      role: userRole,
      organization_id: organization.id
    };
    const token = generateToken(user);

    return res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: userId,
        name,
        email,
        role: userRole,
        organizationId: organization.id,
        organizationName: organization.name
      }
    });
  } catch (error) {
    return next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "email and password are required" });
    }

    const user = await userModel.findByEmail(email);
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user);
    return res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        organizationId: user.organization_id
      }
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = { register, login };
