import express from "express";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  const { email, password } = req.body;

  // For now, just simulate a database
  const users = [
    { email: "test@example.com", password: "123456" },
    { email: "gerald@example.com", password: "mysecret" },
  ];

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    res.status(200).json({ success: true, message: "Login successful" });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
}