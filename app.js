const express = require("express");

const { connectDB } = require("./mongodb/db");
const healthRouter = require("./modules/health/routes/health.routes");
const bookingRouter = require("./modules/bookings/routes/bookings.routes");

const PORT = 3000;

const app = express();

app.use(express.json());
app.use(express.urlencoded())

app.use("/", healthRouter);
app.use("/", bookingRouter);

app.listen(PORT, () => {
    console.log(`Server started at port ${PORT}`);
});

(
    async () => {
        try {
            await connectDB();
            console.log("Connected to db successfully");
        } catch (err) {
            console.log("Error connecting to db", err);
        }
    }
)();
