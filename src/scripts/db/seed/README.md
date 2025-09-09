# Database Seed Scripts

This directory contains modular database seeding scripts for the IELTS application. The original monolithic seed file has been broken down into logical, maintainable modules.

## Structure

```
src/scripts/db/seed/
├── index.ts           # Main orchestration file
├── users.ts           # User creation and authentication
├── tests.ts           # Test and test session creation
├── passages.ts        # Reading passage creation
├── question-groups.ts # Question group creation
├── questions.ts       # Question creation
├── answer-keys.ts     # Answer key creation
└── README.md          # This documentation
```

## Files Overview

### `index.ts`

The main orchestration file that imports and calls all the individual seeding functions in the correct order. This maintains the same functionality as the original monolithic file but with better organization.

### `users.ts`

Handles user creation using better-auth, including fallback mechanisms for manual user creation if authentication fails.

### `tests.ts`

Creates the main test and test sessions. Contains functions for:

- `seedTests()` - Creates the IELTS practice test
- `seedTestSessions()` - Creates test sessions for users

### `passages.ts`

Creates reading passages for the test. Each passage has a title, content, and is associated with a specific test part.

### `question-groups.ts`

Creates question groups that define the structure and type of questions. Supports various question types:

- Reading: completion, single MCQ, multiple MCQ, true/false
- Writing: academic writing tasks
- Speaking: speaking parts

### `questions.ts`

Creates individual questions within each group. Handles different question formats and content types including:

- Text-based questions
- Multiple choice questions with options
- Audio URLs for speaking questions

### `answer-keys.ts`

Creates answer keys for all questions based on their type and question number. Includes logic for:

- Completion questions with sample answers
- MCQ questions with correct options
- True/false questions with alternating answers
- Writing/speaking tasks with assessment placeholders

## Usage

To run the complete seeding process:

```bash
npm run db:seed
# or
npx tsx src/scripts/db/seed/index.ts
```

## Benefits of Modular Structure

1. **Maintainability**: Each module has a single responsibility
2. **Reusability**: Individual seeding functions can be called independently
3. **Testability**: Easier to test individual seeding logic
4. **Readability**: Clearer code organization and easier to understand
5. **Extensibility**: New seeding modules can be added without affecting existing ones

## Adding New Seed Data

To add new seed data:

1. Create a new module file (e.g., `new-feature.ts`)
2. Export a seeding function
3. Import and call it in `index.ts` in the appropriate order
4. Update this README with the new module information

## Dependencies

All modules depend on:

- Database connection (`@/db`)
- Schema definitions (`@/db/schema/*`)
- Authentication client (`@/lib/auth-client`)
- UUID generation (`uuid`)
- Environment configuration (`dotenv`)
