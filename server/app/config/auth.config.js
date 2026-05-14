module.exports = {
  secret: process.env.JWT_SECRET || "your-secret-key",
  user: "your email", 
  pass: process.env.EMAIL_PASS, 
};