const { v4: uuidv4 } = require("uuid");
const { collection } = require("../config/db");

const Notifications = collection("notifications");

function createNotification({ userId, title, message, type = "INFO" }) {
  const notif = {
    id: uuidv4(),
    userId,
    title,
    message,
    type,
    read: false,
    createdAt: new Date().toISOString(),
  };
  return Notifications.insert(notif);
}

module.exports = { Notifications, createNotification };
