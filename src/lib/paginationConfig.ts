/**
 * Pagination Configuration
 * Centralized configuration for pagination limits across the application
 */

export const PAGINATION_CONFIG = {
  // Default pagination limits for different sections
  GALLERY: {
    DEFAULT_LIMIT: 12,
    OPTIONS: [12, 24, 36, 48],
  },
  FAQS: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 30, 50],
  },
  TOURS: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 50, 100],
  },
  VISA: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 30, 50],
  },
  SERVICE_CONTACT: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 30, 50],
  },
  REVIEWS: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 30, 50],
  },
  TEAM: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 30, 50],
  },
  CONTACTS: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 30, 50],
  },
  USERS: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 30, 50],
  },
  QUERIES: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 30, 50],
  },
  BOOKINGS: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 30, 50],
  },
  VISA_BOOKINGS: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 30, 50],
  },
  BLOGS: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 30, 50],
  },
  COUNTRIES: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 30, 50],
  },
  TOUR_CATEGORIES: {
    DEFAULT_LIMIT: 10,
    OPTIONS: [10, 20, 30, 50],
  },
} as const;

/**
 * Get pagination limit for a specific section
 */
export const getPaginationLimit = (
  section: keyof typeof PAGINATION_CONFIG,
  customLimit?: number
): number => {
  return customLimit || PAGINATION_CONFIG[section].DEFAULT_LIMIT;
};

/**
 * Get pagination options for a specific section
 */
export const getPaginationOptions = (
  section: keyof typeof PAGINATION_CONFIG
): number[] => {
  return [...PAGINATION_CONFIG[section].OPTIONS];
};
