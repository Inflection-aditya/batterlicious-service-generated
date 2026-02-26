# UserReviews Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The UserReviews module manages userreviews functionality in the application.

It handles userreviews creation, retrieval, updates, and deletion operations.


Each userreviews contains information about userid, reviewtype, overallrating, foodqualityrating, packagingrating


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/user.reviews/user.reviews.controller.ts`](../src/api/user.reviews/user.reviews.controller.ts) | Main controller handling userreviews endpoints |
| 2 | Routes | [`src/api/user.reviews/user.reviews.routes.ts`](../src/api/user.reviews/user.reviews.routes.ts) | API route definitions for userreviews |
| 3 | Service | [`src/database/typeorm/services/user.reviews.service.ts`](../src/database/typeorm/services/user.reviews.service.ts) | Business logic for userreviews operations |
| 4 | Entity | [`src/database/typeorm/models/user.reviews.entity.ts`](../src/database/typeorm/models/user.reviews.entity.ts) | UserReviews entity definition |

**Base Route**: `/api/v1/user-reviews`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE user_reviews (
    UserId VARCHAR(36) NOT NULL,
    ReviewType VARCHAR(255) NOT NULL,
    OverallRating INT NOT NULL,
    FoodQualityRating INT NOT NULL,
    PackagingRating INT NOT NULL,
    ValueRating INT NOT NULL,
    ServiceRating INT NOT NULL,
    ReviewTitle VARCHAR(255) NOT NULL,
    ReviewText TEXT NOT NULL,
    FOREIGN KEY (UserId) REFERENCES User(id)
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`UserReviews domain types - Create & Update models, Search filters`](../src/domain.types/user.reviews.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/user-reviews/create` | Create a new userreviews | Yes | Public | CreateUserReviewsDto |
| GET | `/api/v1/user-reviews/search` | Search/filter userreviewss | Yes | Public | - |
| GET | `/api/v1/user-reviews/:id` | Get userreviews by ID | Yes | Public | - |
| PUT | `/api/v1/user-reviews/:id` | Update userreviews | Yes | Public | UpdateUserReviewsDto |
| DELETE | `/api/v1/user-reviews/:id` | Delete userreviews | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-userreviews-creation"></a>
### Successful UserReviews Creation
```json
{
  "success": true,
  "message": "UserReviews created successfully.",
  "data": {
    "UserReviews": {
      "UserId": "550e8400-e29b-41d4-a716-446655440000",
      "ReviewType": "example-value",
      "OverallRating": 123,
      "FoodQualityRating": 123,
      "PackagingRating": 123,
      "ValueRating": 123,
      "ServiceRating": 123,
      "ReviewTitle": "example-value",
      "ReviewText": "example-value"
    }
  },
  "timestamp": "2026-02-26T15:33:23.024Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "UserReviews not found",
  "error": {
    "code": 404,
    "details": "The requested userreviews could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.024Z"
}
```
---
