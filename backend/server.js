
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path=require("path");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const incomeRoutes = require("./routes/incomeRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();

// Middleware to handle CORS

app.use(
    cors({
        origin:"http://localhost:5173",// process.env.CLIENT_URL || "*",
        methods: ["GET", "POST","PUT","DELETE"],
        allowedHeaders: ["Content-Type","Authorization"],
    })
);
app.use(express.json());

//server uploads folder 
app.use("/uploads",express.static(path.join(__dirname,"uploads")));


connectDB();

console.log("📍 After DB connect, starting server...");

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/income", incomeRoutes); 
app.use("/api/v1/expense", expenseRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);

app.get('/', (req, res) => {
  res.send('API is working');
});


const PORT=process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));

