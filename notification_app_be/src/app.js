const express = require("express");
const cors = require("cors");

const notificationRoutes =
    require("./routes/notificationRoutes");

const errorHandler =
    require("./middleware/errorMiddleware");

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {

    res.send(
        "Notification API Running"
    );
});

app.use(
    "/api/v1/notifications",
    notificationRoutes
);

app.use(errorHandler);

module.exports = app;