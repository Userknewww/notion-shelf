/**
 * Auto-generated entity types
 * Contains all CMS collection interfaces in a single file 
 */

/**
 * Collection ID: faqs
 * Interface for FAQs
 */
export interface FAQs {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  questionText?: string;
  /** @wixFieldType text */
  answerText?: string;
  /** @wixFieldType text */
  category?: string;
  /** @wixFieldType number */
  displayOrder?: number;
  /** @wixFieldType boolean */
  isFeatured?: boolean;
}


/**
 * Collection ID: legalpolicies
 * Interface for LegalPolicies
 */
export interface LegalPolicies {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  policyTitle?: string;
  /** @wixFieldType text */
  policyType?: string;
  /** @wixFieldType text */
  policyContent?: string;
  /** @wixFieldType date */
  lastUpdatedDate?: Date | string;
  /** @wixFieldType text */
  policySlug?: string;
}
