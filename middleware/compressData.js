// middleware/compressData.js
app.use((req, res, next) => {
  res.compressData = (data) => {
    // Compress JSON responses for slow networks
    return compressJson(data);
  };
  next();
});