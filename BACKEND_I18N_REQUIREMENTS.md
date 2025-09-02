# Backend Internationalization (i18n) Requirements

## Overview
To fully support internationalization in your Vaaraahi App, the backend needs to handle localized content and user language preferences.

## Required Backend Changes

### 1. Database Schema Updates

#### User Language Preference
```sql
-- Add language preference to user table
ALTER TABLE users ADD COLUMN preferred_language VARCHAR(5) DEFAULT 'en';
-- Supported values: 'en', 'hi', 'kn', 'te'
```

#### Localized Content Tables
```sql
-- Product localization
CREATE TABLE product_translations (
    id SERIAL PRIMARY KEY,
    product_id INTEGER REFERENCES products(id),
    language_code VARCHAR(5) NOT NULL,
    name VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(product_id, language_code)
);

-- Category localization  
CREATE TABLE category_translations (
    id SERIAL PRIMARY KEY,
    category_id INTEGER REFERENCES categories(id),
    language_code VARCHAR(5) NOT NULL,
    name VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(category_id, language_code)
);

-- Static content localization (for app content)
CREATE TABLE content_translations (
    id SERIAL PRIMARY KEY,
    content_key VARCHAR(255) NOT NULL,
    language_code VARCHAR(5) NOT NULL,
    content TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(content_key, language_code)
);
```

### 2. API Endpoints

#### Language Preference Management
```javascript
// Update user language preference
PUT /api/user/language
{
  "language": "hi" // or "en", "kn", "te"
}

// Get user language preference
GET /api/user/language
Response: {
  "language": "hi",
  "supported_languages": ["en", "hi", "kn", "te"]
}
```

#### Localized Content APIs
```javascript
// Get products with localization
GET /api/products?lang=hi
Response: {
  "products": [
    {
      "id": 1,
      "name": "उत्पाद का नाम", // Localized name
      "description": "उत्पाद का विवरण", // Localized description
      "price": 1000,
      // ... other fields
    }
  ]
}

// Get categories with localization
GET /api/categories?lang=kn
Response: {
  "categories": [
    {
      "id": 1,
      "name": "ವರ್ಗದ ಹೆಸರು", // Localized name
      "description": "ವರ್ಗದ ವಿವರಣೆ" // Localized description
    }
  ]
}
```

### 3. Middleware Implementation

#### Language Detection Middleware
```javascript
// Express.js middleware example
const languageMiddleware = (req, res, next) => {
  // Priority order for language detection:
  // 1. Query parameter (?lang=hi)
  // 2. User preference from database
  // 3. Accept-Language header
  // 4. Default to 'en'
  
  let language = req.query.lang;
  
  if (!language && req.user) {
    language = req.user.preferred_language;
  }
  
  if (!language) {
    const acceptLanguage = req.headers['accept-language'];
    language = parseAcceptLanguage(acceptLanguage);
  }
  
  language = language || 'en';
  
  // Validate language is supported
  const supportedLanguages = ['en', 'hi', 'kn', 'te'];
  if (!supportedLanguages.includes(language)) {
    language = 'en';
  }
  
  req.language = language;
  next();
};
```

### 4. Content Management

#### Admin Interface Requirements
- Content management system to handle translations
- Ability to add/edit translations for all supported languages
- Bulk import/export functionality for translations
- Translation status tracking (translated, pending, needs review)

#### Translation Workflow
```javascript
// Example API for managing translations
POST /admin/translations
{
  "content_key": "product.add_to_cart",
  "translations": {
    "en": "Add to Cart",
    "hi": "कार्ट में जोड़ें",
    "kn": "ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ",
    "te": "కార్ట్‌కు జోడించండి"
  }
}
```

### 5. Error Messages & Notifications

#### Localized Error Responses
```javascript
// Error response structure
{
  "success": false,
  "error": {
    "code": "INVALID_EMAIL",
    "message": "अमान्य ईमेल पता", // Localized based on user's language
    "message_key": "error.invalid_email" // For client-side translations
  }
}
```

### 6. Search & Filtering

#### Multi-language Search
```sql
-- Search across all languages for products
SELECT DISTINCT p.* 
FROM products p
LEFT JOIN product_translations pt ON p.id = pt.product_id
WHERE pt.name ILIKE '%search_term%' 
   OR pt.description ILIKE '%search_term%'
   OR p.name ILIKE '%search_term%' -- fallback to original
ORDER BY 
  CASE WHEN pt.language_code = 'user_language' THEN 1 ELSE 2 END,
  p.created_at DESC;
```

### 7. Performance Considerations

#### Caching Strategy
- Cache translations by language code
- Use Redis/Memcached for frequently accessed translations
- Implement cache invalidation when translations are updated

#### Database Optimization
```sql
-- Indexes for better performance
CREATE INDEX idx_product_translations_lang ON product_translations(product_id, language_code);
CREATE INDEX idx_category_translations_lang ON category_translations(category_id, language_code);
CREATE INDEX idx_content_translations_key_lang ON content_translations(content_key, language_code);
```

### 8. Migration Scripts

#### Data Migration
```javascript
// Script to populate default English translations
const migrateExistingContent = async () => {
  // Migrate existing product names/descriptions to English translations
  const products = await db.query('SELECT * FROM products');
  
  for (const product of products) {
    await db.query(
      'INSERT INTO product_translations (product_id, language_code, name, description) VALUES ($1, $2, $3, $4)',
      [product.id, 'en', product.name, product.description]
    );
  }
};
```

## Implementation Priority

1. **High Priority**
   - User language preference storage and retrieval
   - Basic product/category translation support
   - Language detection middleware

2. **Medium Priority**
   - Admin interface for managing translations
   - Error message localization
   - Multi-language search functionality

3. **Low Priority**
   - Advanced caching strategies
   - Bulk translation import/export
   - Translation workflow management

## Testing Requirements

- Unit tests for language detection
- Integration tests for localized API responses
- Load testing with multiple language requests
- UI testing with different languages

## Security Considerations

- Validate language codes to prevent injection attacks
- Sanitize translated content before storing
- Implement proper access controls for translation management

---

This document provides a comprehensive guide for implementing backend internationalization support for the Vaaraahi App.