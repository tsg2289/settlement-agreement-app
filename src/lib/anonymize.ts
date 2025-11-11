/**
 * Data Anonymization Utility
 * Removes PII before sending to external AI services
 * SOC2 Compliance: Ensures client data privacy
 */

interface AnonymizationMap {
  [key: string]: string;
}

// Common PII patterns to detect and anonymize
const PII_PATTERNS = {
  email: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
  phone: /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g,
  ssn: /\b\d{3}-\d{2}-\d{4}\b/g,
  creditCard: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g,
  // Add more patterns as needed
};

export class DataAnonymizer {
  private mapping: AnonymizationMap = {};
  private counter = 0;

  /**
   * Anonymize text by replacing PII with placeholders
   */
  anonymize(text: string): { anonymized: string; mapping: AnonymizationMap } {
    let anonymized = text;
    const mapping: AnonymizationMap = {};

    // Anonymize emails
    anonymized = anonymized.replace(PII_PATTERNS.email, (match) => {
      if (!mapping[match]) {
        mapping[match] = `[EMAIL_${++this.counter}]`;
      }
      return mapping[match];
    });

    // Anonymize phone numbers
    anonymized = anonymized.replace(PII_PATTERNS.phone, (match) => {
      if (!mapping[match]) {
        mapping[match] = `[PHONE_${++this.counter}]`;
      }
      return mapping[match];
    });

    // Anonymize SSN
    anonymized = anonymized.replace(PII_PATTERNS.ssn, (match) => {
      if (!mapping[match]) {
        mapping[match] = `[SSN_${++this.counter}]`;
      }
      return mapping[match];
    });

    // Anonymize credit cards
    anonymized = anonymized.replace(PII_PATTERNS.creditCard, (match) => {
      if (!mapping[match]) {
        mapping[match] = `[CARD_${++this.counter}]`;
      }
      return mapping[match];
    });

    // Store mapping for de-anonymization
    this.mapping = { ...this.mapping, ...mapping };

    return { anonymized, mapping };
  }

  /**
   * De-anonymize text using stored mapping
   */
  deanonymize(text: string, mapping: AnonymizationMap): string {
    let deanonymized = text;
    Object.entries(mapping).forEach(([original, placeholder]) => {
      deanonymized = deanonymized.replace(new RegExp(placeholder, 'g'), original);
    });
    return deanonymized;
  }

  /**
   * Anonymize object data
   */
  anonymizeObject<T extends Record<string, any>>(
    obj: T
  ): { anonymized: T; mapping: AnonymizationMap } {
    const mapping: AnonymizationMap = {};
    const anonymized = JSON.parse(JSON.stringify(obj));

    const processValue = (value: any): any => {
      if (typeof value === 'string') {
        const result = this.anonymize(value);
        Object.assign(mapping, result.mapping);
        return result.anonymized;
      } else if (typeof value === 'object' && value !== null) {
        if (Array.isArray(value)) {
          return value.map(processValue);
        } else {
          const processed: any = {};
          for (const key in value) {
            processed[key] = processValue(value[key]);
          }
          return processed;
        }
      }
      return value;
    };

    for (const key in anonymized) {
      anonymized[key] = processValue(anonymized[key]);
    }

    return { anonymized, mapping };
  }
}

export const anonymizer = new DataAnonymizer();

