import { env } from '../config/env.js';
import { BadRequestError, NotFoundError } from '../helpers/AppError.js';
import { encryptSensitive, sha256 } from '../helpers/crypto.js';
import { EnquiryModel } from '../models/EnquiryModel.js';
import { enquiryRepository } from '../repositories/EnquiryRepository.js';
import { auditService } from './AuditService.js';

export class EnquiryService {
  constructor(repo = enquiryRepository, audit = auditService) {
    this.repo = repo;
    this.audit = audit;
  }

  async submitPublic(payload, context = {}) {
    // Anti-bot honeypot field: if filled by a spam bot, reject cleanly
    if (payload.website && payload.website.trim().length > 0) {
      await this.audit.log({
        context,
        action: 'ENQUIRY_BOT_HONEYPOT_BLOCKED',
        resource: 'enquiry',
        severity: 'warning',
      });
      throw new BadRequestError('Invalid enquiry submission.');
    }

    const normalizedEmail = (payload.email || '').trim().toLowerCase();
    const normalizedPhone = (payload.phone || '').replace(/\s+/g, '').trim();
    const retentionUntil = new Date(
      Date.now() + env.ENQUIRY_RETENTION_DAYS * 24 * 60 * 60 * 1000
    );

    const created = await this.repo.create({
      full_name: payload.name,
      phone_encrypted: encryptSensitive(payload.phone),
      phone_hash: sha256(normalizedPhone),
      email_encrypted: encryptSensitive(normalizedEmail),
      email_hash: normalizedEmail ? sha256(normalizedEmail) : '',
      service_name: payload.service,
      message_encrypted: encryptSensitive(payload.message || ''),
      status: 'new',
      internal_notes: '',
      consent_given: Boolean(payload.consent),
      consent_at: new Date(),
      retention_until: retentionUntil,
      is_anonymized: false,
      source_ip: context.ip || '',
    });

    await this.audit.log({
      context,
      action: 'ENQUIRY_SUBMITTED',
      resource: 'enquiry',
      resourceId: created.id,
      metadata: { service: payload.service, consentGiven: Boolean(payload.consent) },
    });

    return {
      id: created.id,
      service: created.service_name,
      createdAt: created.created_at,
    };
  }

  async list({ status, search, limit, offset, maskPii = false }) {
    const { rows, total } = await this.repo.findFiltered({
      status,
      search,
      limit,
      offset,
    });
    return {
      items: rows.map((row) => EnquiryModel.toDTO(row, { maskPii })),
      total,
    };
  }

  async update(id, { status, internalNotes }, actor, context) {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundError('Enquiry');

    const updateData = {};
    if (status !== undefined) updateData.status = status;
    if (internalNotes !== undefined) updateData.internal_notes = internalNotes;

    const updated = await this.repo.updateById(id, updateData);
    await this.audit.log({
      actor,
      context,
      action: 'ENQUIRY_UPDATED',
      resource: 'enquiry',
      resourceId: id,
      metadata: { status: updated.status },
    });

    return EnquiryModel.toDTO(updated);
  }

  async remove(id, actor, context) {
    const deleted = await this.repo.deleteById(id);
    if (!deleted) throw new NotFoundError('Enquiry');

    await this.audit.log({
      actor,
      context,
      action: 'ENQUIRY_DELETED',
      resource: 'enquiry',
      resourceId: id,
      severity: 'warning',
    });

    return { id: deleted.id };
  }

  // GDPR / Data Privacy Subject Access Export
  async exportDataSubject({ email, phone }, actor, context) {
    const emailHash = email ? sha256(email.trim().toLowerCase()) : '';
    const phoneHash = phone ? sha256(phone.replace(/\s+/g, '').trim()) : '';
    if (!emailHash && !phoneHash) {
      throw new BadRequestError('Provide an email or phone number to locate subject records.');
    }

    const rows = await this.repo.findBySubjectHashes({ emailHash, phoneHash });
    await this.audit.log({
      actor,
      context,
      action: 'PRIVACY_SUBJECT_EXPORT',
      resource: 'privacy',
      severity: 'warning',
      metadata: { matchedRecords: rows.length },
    });

    return rows.map((row) => EnquiryModel.toDTO(row, { maskPii: false }));
  }

  // GDPR / Right to Erasure (Anonymization)
  async anonymizeDataSubject({ email, phone }, actor, context) {
    const emailHash = email ? sha256(email.trim().toLowerCase()) : '';
    const phoneHash = phone ? sha256(phone.replace(/\s+/g, '').trim()) : '';
    if (!emailHash && !phoneHash) {
      throw new BadRequestError('Provide an email or phone number to anonymize records.');
    }

    const anonymizedCount = await this.repo.anonymizeBySubjectHashes({
      emailHash,
      phoneHash,
    });
    await this.audit.log({
      actor,
      context,
      action: 'PRIVACY_SUBJECT_ANONYMIZED',
      resource: 'privacy',
      severity: 'critical',
      metadata: { anonymizedCount },
    });

    return { anonymizedCount };
  }

  // Data Retention Policy Enforcement
  async purgeExpiredRetention(actor, context) {
    const purgedCount = await this.repo.purgeExpiredRetention();
    await this.audit.log({
      actor,
      context,
      action: 'PRIVACY_RETENTION_PURGE',
      resource: 'privacy',
      severity: 'warning',
      metadata: { purgedCount },
    });
    return { purgedCount };
  }
}

export const enquiryService = new EnquiryService();
