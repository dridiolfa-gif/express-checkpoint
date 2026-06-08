function workingHoursMiddleware(req, res, next) {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (!isWeekday || !isWorkingHour) {
    return res.status(403).render("closed", {
      title: "Closed",
      currentTime: now.toLocaleString(),
    });
  }

  return next();
}

module.exports = { workingHoursMiddleware };
