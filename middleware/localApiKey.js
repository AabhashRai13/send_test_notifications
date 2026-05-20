function requireLocalApiKey(req, res, next) {
  const expectedApiKey = process.env.LOCAL_API_KEY;

  if (!expectedApiKey) {
    return next();
  }

  const providedApiKey = req.get('x-api-key');

  if (providedApiKey !== expectedApiKey) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or missing API key.',
    });
  }

  return next();
}

module.exports = requireLocalApiKey;
