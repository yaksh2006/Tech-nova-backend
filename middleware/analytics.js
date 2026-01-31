// middleware/analytics.js
app.use((req, res, next) => {
  logRequest(req); // Log for analytics: district, device type, network quality
  next();
});