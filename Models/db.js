const mongoose = require('mongoose');
require('dotenv').config(); // Load environment variables

const mongo_url = process.env.MONGO_CONN;

mongoose.connect(mongo_url)
  .then(() => {
    console.log("✅ Mongo connection is success");
  })
  .catch((err) => {
    console.error("❌ There is some error:", err.message);
  });
