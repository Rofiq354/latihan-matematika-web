export const getHealthCheck = (req, res) => {
  res.json({ status: "ok", message: "API Latihan Matematika siap digunakan" });
};