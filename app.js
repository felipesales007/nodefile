require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

app.listen(process.env.APP_PORT, () =>
  console.log(`Servidor rodando na porta ${process.env.APP_PORT}`)
);

// DB Connection
const connectDB = require("./db/conn");
connectDB();

// Routes
const router = require("./routes/router");
app.use("/api", router);
