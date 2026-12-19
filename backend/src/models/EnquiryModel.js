import { decryptSensitive } from '../helpers/crypto.js';
import { maskEmail, maskPhone } from '../helpers/sanitize.js';
import { BaseModel } from './BaseModel.js';

export class EnquiryModel extends BaseModel {
  static toDTO(row, { maskPii = false } = {}) {
    if (!row) return null;
    const rawPhone = decryptSensitive(row.phone_encrypted || '');
    const rawEmail = decryptSensitive(row.email_encrypted || '');
    const rawMessage = decryptSensitive(row.message_encrypted || '');

    return {
      id: row.id,
      fullName: row.full_name,
      phone: maskPii ? maskPhone(rawPhone) : rawPhone,
      email: maskPii ? maskEmail(rawEmail) : rawEmail,
      serviceName: row.service_name,
      message: rawMessage,
      status: row.status,
      internalNotes: row.internal_notes || '',
      consentGiven: Boolean(row.consent_given),
      consentAt: this.toIso(row.consent_at),
      retentionUntil: this.toIso(row.retention_until),
      isAnonymized: Boolean(row.is_anonymized),
      createdAt: this.toIso(row.created_at),
      updatedAt: this.toIso(row.updated_at),
    };
  }
}
