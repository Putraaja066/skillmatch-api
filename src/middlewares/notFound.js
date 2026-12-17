export function notFound(_req, res) {
  res.status(404).json({
    success: false,
    data: null,
    message: 'Endpoint tidak ditemukan.',
  });
}
