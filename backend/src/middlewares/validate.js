import { ValidationError } from '../helpers/AppError.js';

function formatZodIssues(issues = []) {
  return issues.map((issue) => ({
    field: issue.path?.join('.') || 'root',
    message: issue.message,
  }));
}

export function validate({ body, params, query } = {}) {
  return (req, _res, next) => {
    try {
      if (params) {
        const res = params.safeParse(req.params);
        if (!res.success) {
          return next(
            new ValidationError('Invalid route parameters.', formatZodIssues(res.error.issues))
          );
        }
        req.params = res.data;
      }

      if (query) {
        const res = query.safeParse(req.query);
        if (!res.success) {
          return next(
            new ValidationError('Invalid query parameters.', formatZodIssues(res.error.issues))
          );
        }
        req.validatedQuery = res.data;
      }

      if (body) {
        const res = body.safeParse(req.body);
        if (!res.success) {
          return next(
            new ValidationError('Validation failed.', formatZodIssues(res.error.issues))
          );
        }
        req.body = res.data;
      }

      return next();
    } catch (err) {
      return next(err);
    }
  };
}
