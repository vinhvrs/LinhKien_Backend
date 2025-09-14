const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
const { errorHandler } = require("./middleware/error.middleware.js");

const authRoutes = require("./routes/auth.routes.js");
const bannerRoutes = require("./routes/banner.routes.js");
const serviceRoutes = require("./routes/service.routes.js");
const productRoutes = require("./routes/product.routes.js");
const categoryRoutes = require("./routes/category.routes.js");
const categoryServiceRoutes = require("./routes/categoryService.routes.js");
const requestRoutes = require("./routes/request.routes.js");


dotenv.config();

const app = express();

// Middlewares
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/banners", bannerRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/products", productRoutes);
app.use("/api/category-services", categoryServiceRoutes);
app.use("/api", requestRoutes);

// Error handler
app.use(errorHandler);

module.exports = app;
