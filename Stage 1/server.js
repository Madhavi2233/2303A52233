const express = require("express");
const notificationsRoute = require("./routes/notifications");

const app = express();
app.use(express.json());
app.use("/api", notificationsRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
