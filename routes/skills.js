const express = require("express");
const router = express.Router();

router.get("/skills", (req, res) => {
  res.json([
    {
      category: "Frontend",
      color: "text-blue-500",
      items: ["React", "Tailwind", "JavaScript", "HTML", "CSS"]
    },
    {
      category: "Backend",
      color: "text-green-500",
      items: ["Node.js", "Express", "MongoDB"]
    }
  ]);
});

module.exports = router;
