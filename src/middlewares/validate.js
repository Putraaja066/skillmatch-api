export function validate(schemas) {
  return (req, _res, next) => {
    try {
      req.validated = {};
      for (const [part, schema] of Object.entries(schemas)) {
        req.validated[part] = schema.parse(req[part]);
      }
      next();
    } catch (error) {
      next(error);
    }
  };
}
