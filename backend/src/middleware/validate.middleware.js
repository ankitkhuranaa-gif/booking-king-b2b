const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
  if (error) {
    const messages = error.details.map(d => ({ field: d.path.join('.'), message: d.message.replace(/"/g, '') }));
    return res.status(400).json({ success: false, error: 'Validation failed', details: messages });
  }
  next();
};
module.exports = { validate };
