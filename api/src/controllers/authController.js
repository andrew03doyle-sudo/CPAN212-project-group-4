
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { validateUser } from "../validators/userValidator.js";

// return user info without the password hash
function safeUser(user) {
  return {
    id: user._id,
    email: user.email
  };
}

// save a new login session
function startSession(req, userId) {
  return new Promise((resolve, reject) => {
    req.session.regenerate((err) => {
      if (err) return reject(err);

      req.session.userId = userId.toString();

      req.session.save((err) => {
        if (err) return reject(err);
        resolve();
      });
    });
  });
}

// register a user
export async function register(req, res) {
  const { email, password } = req.body || {};
  const errors = validateUser(email, password);

  if (errors.length > 0) {
    return res.status(400).json({
      error: {
        message: "Invalid registration information",
        details: errors
      }
    });
  }

  const cleanEmail = email.trim().toLowerCase();

  const existing = await User.findOne({ email: cleanEmail });

  if (existing) {
    return res.status(400).json({
      error: {
        message: "Email already registered",
        details: []
      }
    });
  }

  const passwordHash = await bcrypt.hash(password, 12);

  let user;

  try {
    user = await User.create({
      email: cleanEmail,
      passwordHash
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        error: {
          message: "Email already registered",
          details: []
        }
      });
    }
    throw err;
  }

  await startSession(req, user._id);

  res.status(201).json(safeUser(user));
}

// log in
export async function login(req, res) {
  const { email, password } = req.body || {};

  const invalid = {
    error: {
      message: "Invalid email or password",
      details: []
    }
  };

  if (typeof email !== "string" ||
      typeof password !== "string") {
    return res.status(401).json(invalid);
  }

  const user = await User.findOne({
    email: email.trim().toLowerCase()
  }).select("+passwordHash");

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json(invalid);
  }

  await startSession(req, user._id);

  res.status(200).json(safeUser(user));
}

// log out
export function logout(req, res, next) {
  req.session.destroy((err) => {
    if (err) return next(err);

    res.clearCookie("connect.sid", { path: "/" });
    res.status(200).json({ message: "Logged out" });
  });
}

// get current user
export async function me(req, res) {
  if (!req.session.userId) {
    return res.status(401).json({
      error: {
        message: "Not signed in",
        details: []
      }
    });
  }

  const user = await User.findById(req.session.userId);

  if (!user) {
    return res.status(401).json({
      error: {
        message: "Not signed in",
        details: []
      }
    });
  }

  res.status(200).json(safeUser(user));
}
