# Shared Types

This directory contains shared TypeScript types used across the Portfolio Maker project.

## Usage

### In Backend

```typescript
import { PortfolioData, GenerationResult } from '../shared/types';
```

### In Frontend

```typescript
import { ApiResponse, GenerationStatus } from '../../shared/types';
```

### In Portfolio Template

```typescript
import { PortfolioData } from '../shared/types';
```

## Type Categories

- **Portfolio Data Structure**: Core data types for portfolio content
- **API Types**: Request/response types for API endpoints
- **Generation Types**: Types for portfolio generation process
- **File Upload Types**: Types for resume file handling
- **Validation Types**: Types for data validation
- **Build Types**: Types for build process
- **Error Codes**: Enumeration of error codes
- **Icon Mapping Types**: Types for icon mapping utilities
- **Configuration Types**: Application configuration types
- **Utility Types**: Generic utility types

## Updating Types

When modifying types, ensure changes are reflected in:
1. Backend services and controllers
2. Frontend components and API service
3. Portfolio template data structure
