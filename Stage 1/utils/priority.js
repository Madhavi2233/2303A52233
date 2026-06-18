const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

function sortNotifications(notifications) {
  return notifications.sort((a, b) => {
    const weightDiff = weights[b.Type] - weights[a.Type];
    if (weightDiff !== 0) return weightDiff;
    return new Date(b.Timestamp) - new Date(a.Timestamp);
  });
}

function getTopNotifications(notifications, n = 10) {
  const sorted = sortNotifications(notifications);
  return sorted.slice(0, n);
}

module.exports = { getTopNotifications };
