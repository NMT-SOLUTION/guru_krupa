export class BaseModel {
  static toIso(value) {
    if (!value) return null;
    const d = value instanceof Date ? value : new Date(value);
    return Number.isNaN(d.getTime()) ? null : d.toISOString();
  }

  static mapMany(rows, mapper) {
    if (!Array.isArray(rows)) return [];
    return rows.map((row) => mapper(row));
  }
}
