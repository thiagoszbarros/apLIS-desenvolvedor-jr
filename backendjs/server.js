require("dotenv").config();
const express = require("express");
const cors = require("cors");
const i18n = require("i18n");
const pacientesRoutes = require("./routes/pacientes");

const app = express();
const PORT = process.env.PORT || 3001;

// Configure i18n
i18n.configure({
  locales: ["en", "pt"],
  directory: __dirname + "/locales",
  defaultLocale: "pt",
  autoReload: true,
  syncFiles: true,
});

app.use(i18n.init);
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/v1", pacientesRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
