const { v4: uuidv4 } = require("uuid");
const { collection } = require("../config/db");

const Users = collection("users");

const ROLES = ["CITIZEN", "ADMIN", "AUTHORITY"];

function createUser({ name, email, phone, passwordHash, role = "CITIZEN" }) {
  const user = {
    id: uuidv4(),
    name,
    email,
    phone: phone || "",
    passwordHash,
    role,
    createdAt: new Date().toISOString(),
  };
  return Users.insert(user);
}

function findByEmail(email) {
  return Users.findOne((u) => u.email.toLowerCase() === String(email).toLowerCase());
}

function findById(id) {
  return Users.findById(id);
}

function toPublic(user) {
  if (!user) return null;
  const { passwordHash, ...rest } = user;
  return rest;
}

module.exports = { Users, createUser, findByEmail, findById, toPublic, ROLES };
