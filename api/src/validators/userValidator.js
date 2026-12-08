
export function validateUser(email, password) {
  const errors = [];

  if (
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    errors.push("Enter a valid email");
  }

  if (
    typeof password !== "string" ||
    password.length < 8 ||
    Buffer.byteLength(password, "utf8") > 72
  ) {
    errors.push("Password must be at least 8 characters and at most 72 bytes");
  }

  return errors;
}
