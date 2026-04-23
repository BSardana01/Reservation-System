const { Router } = require("express");
const { runHealthCheck } = require("../controllers/health.controller");

const router = Router();
router.all("/health-check", runHealthCheck);

module.exports = router;