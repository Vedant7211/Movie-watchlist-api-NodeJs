export const validateRequest = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const formatted = result.error.format();

      const flatErrors = Object.values(formatted)
        .flat()
        .filter()
        .map((err) => err._error)
        .flat();
      return res.status(400).json({
        error: result.error.errors,
      });
    }

    next();
  };
};
