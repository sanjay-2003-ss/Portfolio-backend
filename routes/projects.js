const express = require("express");
const router = express.Router();

router.get("/projects", (req, res) => {
  res.json([
    {
      title: "Portfolio Website",
      description: "A modern developer portfolio built using MERN + Tailwind + AOS.",
      highlights: ["Responsive UI", "Dark Mode", "AOS Animations", "Reusable Components"],
      technologies: ["React", "Tailwind", "Node.js", "Express"],
      color: "bg-blue-500"
    }
  ]);
});

module.exports = router;
