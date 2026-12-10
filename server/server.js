require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
var path = require("path");
const logger = require("morgan");
const router = require("express").Router();
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");
const db = require("./config/config").get(process.env.NODE_ENV);
const _class = require("./routes/class");
const donor = require("./routes/Donor");
const admin = require("./routes/Admin");
const bloodBank = require("./routes/BloodBank");
const adminNotification = require("./routes/AdminNotifications");
const bankNotification = require("./routes/BankNotifications");
const bloodBottles = require("./routes/BloodBottles");
const patient= require("./routes/Patient");
const bloodRequest = require("./routes/BloodRequest");
const health = require("./routes/Health");

const corsOptions = {
  origin: "*",
  credentials: true, //access-control-allow-credentials:true
  optionSuccessStatus: 200,
};

const app = express();
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    resave: false,
    saveUninitialized: true,
    secret: process.env.SESSION_SECRET,
  })
);
app.use(passport.initialize());
app.use(passport.session());
const directory = path.join(__dirname, "/uploads");
app.use("/uploads", express.static(directory));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(cors(corsOptions));
app.use("/donor", donor);
app.use("/admin", admin);
app.use("/bloodBank", bloodBank);
app.use("/adminNotification", adminNotification);
app.use("/BankNotification", bankNotification);
app.use("/bloodBottle", bloodBottles);
app.use("/patient", patient);
app.use("/bloodRequest", bloodRequest);
app.use("/api/health", health);

mongoose
  .connect(db.DATABASE)
  .then(() => console.log("database is connected"))
  .catch((err) => console.log(err));

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../client/build")));
  app.get("*", (req, res) => {
    res.sendFile(
      path.resolve(__dirname, "..", "client", "build", "index.html")
    );
  });
}

// to run server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("App running on port " + PORT);
});
