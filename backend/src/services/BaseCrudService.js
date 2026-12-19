import { NotFoundError } from '../helpers/AppError.js';
import { auditService } from './AuditService.js';

export class BaseCrudService {
  constructor({ repository, model, resourceName, toDbCreate, toDbUpdate }) {
    this.repository = repository;
    this.model = model;
    this.resourceName = resourceName;
    this.toDbCreate = toDbCreate;
    this.toDbUpdate = toDbUpdate || toDbCreate;
  }

  async list({ activeOnly = false } = {}) {
    const rows = await this.repository.findAll({ activeOnly });
    return rows.map((row) => this.model.toDTO(row));
  }

  async getById(id) {
    const row = await this.repository.findById(id);
    if (!row) throw new NotFoundError(this.resourceName);
    return this.model.toDTO(row);
  }

  async create(payload, actor, context) {
    const dbData = await this.toDbCreate(payload);
    if (dbData.sort_order === undefined) {
      const currentCount = await this.repository.count();
      dbData.sort_order = currentCount + 1;
    }
    const created = await this.repository.create(dbData);
    await auditService.log({
      actor,
      context,
      action: `${this.resourceName.toUpperCase()}_CREATED`,
      resource: this.resourceName,
      resourceId: created.id,
    });
    return this.model.toDTO(created);
  }

  async update(id, payload, actor, context) {
    const existing = await this.repository.findById(id);
    if (!existing) throw new NotFoundError(this.resourceName);

    const dbData = await this.toDbUpdate(payload, existing);
    const updated = await this.repository.updateById(id, dbData);
    await auditService.log({
      actor,
      context,
      action: `${this.resourceName.toUpperCase()}_UPDATED`,
      resource: this.resourceName,
      resourceId: id,
    });
    return this.model.toDTO(updated);
  }

  async remove(id, actor, context) {
    const deleted = await this.repository.deleteById(id);
    if (!deleted) throw new NotFoundError(this.resourceName);

    await auditService.log({
      actor,
      context,
      action: `${this.resourceName.toUpperCase()}_DELETED`,
      resource: this.resourceName,
      resourceId: id,
      severity: 'warning',
    });
    return this.model.toDTO(deleted);
  }

  async reorder(orderedIds, actor, context) {
    const rows = await this.repository.reorder(orderedIds);
    await auditService.log({
      actor,
      context,
      action: `${this.resourceName.toUpperCase()}_REORDERED`,
      resource: this.resourceName,
      metadata: { count: orderedIds.length },
    });
    return rows.map((row) => this.model.toDTO(row));
  }
}
