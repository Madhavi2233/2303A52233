const express = require("express");
const axios = require("axios");
const { getTopNotifications } = require("../utils/priority");

const router = express.Router();

router.get("/notifications", async (req, res) => {
  try {
    const { data } = await axios.get("http://4.224.186.213/evaluation-service/notifications", {
      headers: { Authorization: "http://4.224.186.213/evaluation-service/notifications" } // replace with your client token
    });

    const n = parseInt(req.query.n) || 10;
    const top = getTopNotifications(data.notifications, n);
    res.json({ topNotifications: top });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
});

router.post("/notifications", (req, res) => {
  const payload = req.body || {};
  res.json({ message: "Notification received!", data: payload });
});

module.exports = router;
