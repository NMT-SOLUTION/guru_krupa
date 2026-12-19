export function parsePagination(query = {}, defaults = {}) {
  const maxLimit = defaults.maxLimit || 100;
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(
    maxLimit,
    Math.max(1, Number.parseInt(query.limit, 10) || defaults.limit || 25)
  );
  const offset = (page - 1) * limit;

  const allowedSort = defaults.allowedSort || ['created_at'];
  const sortBy = allowedSort.includes(query.sortBy)
    ? query.sortBy
    : allowedSort[0];
  const sortDir =
    String(query.sortDir || defaults.sortDir || 'desc').toUpperCase() === 'ASC'
      ? 'ASC'
      : 'DESC';

  return { page, limit, offset, sortBy, sortDir };
}

export function buildPaginationMeta(total, page, limit) {
  const totalCount = Number(total) || 0;
  return {
    total: totalCount,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(totalCount / limit)),
  };
}
