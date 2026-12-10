const router = require("express").Router();

// Liveness health check: responds whenever the server process is running.
// No DB call and no auth so it stays up even when MongoDB is disconnected.
router.get("/", (req, res) => {
  res.status(200).json({ status: "ok" });
});

module.exports = router;
