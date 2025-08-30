const ensureAuthenticated = require("../Middleware/Auth");
const router = require("express").Router();

// Protected route
router.get("/", ensureAuthenticated, (req, res) => {
  res.status(200).json([
    {
      name: "mobile",
      price: 1000,
    },
    {
      name: "mle",
      price: 1000,
    },
  ]);
});

module.exports = router;
