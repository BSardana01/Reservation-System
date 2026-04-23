const { Router } = require("express");
const { createBooking, getBookingAvailability } = require("../controllers/bookings.controllers");

const router = Router();

const apiBasePath = "/v1/bookings";

// POST /v1/bookings → req.body { venueId, seatId, startTime, endTime }
router.post(`${apiBasePath}`, createBooking);

// GET /v1/bookings/availability?userId=&startTime&endTime
router.get(`${apiBasePath}/availability`, getBookingAvailability);

module.exports = router;