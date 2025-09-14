const app = require("./src/app.js");
const Database = require("./src/config/db.js");
const Cloud = require("./src/config/cloud.js");

const PORT = process.env.PORT || 4000;

Database.connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error("❌ Failed to connect DB", err);
});