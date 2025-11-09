export const validation = (schema) => {
  return (req, res, next) => {
    let ErorrResult = [];
    for (const key of Object.keys(schema)) {
      const validationErorr = schema[key].validate(req[key], {
        abortEarly: false,
      });
      if (validationErorr?.error) {
        ErorrResult.push(validationErorr.error.details);
      }
    }
    if (ErorrResult.length > 0) {
      return res.json({ msg: "there is error", error: ErorrResult });
    }
    next();
  };
};
