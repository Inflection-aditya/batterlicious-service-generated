# UserReviews Documentation
## Overview


### UserReviews Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `ReviewType` | `String, required` |  |
| `OverallRating` | `Integer, required` |  |
| `FoodQualityRating` | `Integer, required` |  |
| `PackagingRating` | `Integer, required` |  |
| `ValueRating` | `Integer, required` |  |
| `ServiceRating` | `Integer, required` |  |
| `ReviewTitle` | `String, required` |  |
| `ReviewText` | `LongString, required` |  |


### UserReviews Update Fields
_No fields available_


### UserReviews Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `ReviewType` | `String, optional` |  |
| `OverallRating` | `Integer, optional` |  |
| `FoodQualityRating` | `Integer, optional` |  |
| `PackagingRating` | `Integer, optional` |  |
| `ValueRating` | `Integer, optional` |  |
| `ServiceRating` | `Integer, optional` |  |
| `ReviewTitle` | `String, optional` |  |
| `ReviewText` | `LongString, optional` |  |


## How to Use user reviews Methods
### Creating a user reviews
Use `create` to add a new user reviews.
**Example:**
```python
new_data = { "UserId": "{{USER_ID}}",
"ReviewType": faker.Lorem.Sentence(3),
"OverallRating": faker.Random.Int(1, 10000),
"FoodQualityRating": faker.Random.Int(1, 10000),
"PackagingRating": faker.Random.Int(1, 10000),
"ValueRating": faker.Random.Int(1, 10000),
"ServiceRating": faker.Random.Int(1, 10000),
"ReviewTitle": faker.Lorem.Sentence(3),
"ReviewText": faker.Lorem.Paragraph(),
 }
response = await sdk.user_reviews.create(new_data)
print(f"Created: {response.data}")


```
### Getting a user reviews by ID
Use `getById` to retrieve a user reviews by its ID.
**Example:**
```python
response = await sdk.user_reviews.get_by_id(user_reviews_id)
print(f"user_reviews Details: {response.data}")


```
### Searching for user reviews
Use `search` to find user reviews using filters.
**Example:**
```python
query_params = { "UserId": "{{USER_ID}}",
"ReviewType": faker.Lorem.Sentence(3),
"OverallRating": faker.Random.Int(1, 10000),
"FoodQualityRating": faker.Random.Int(1, 10000),
"PackagingRating": faker.Random.Int(1, 10000),
"ValueRating": faker.Random.Int(1, 10000),
"ServiceRating": faker.Random.Int(1, 10000),
"ReviewTitle": faker.Lorem.Sentence(3),
"ReviewText": faker.Lorem.Paragraph(),
 }
response = await sdk.user_reviews.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a user reviews
Use `update` to modify an existing user_reviews.
**Example:**
```python
updated_data = { "UserId": "{{USER_ID}}",
"ReviewType": faker.Lorem.Sentence(3),
"OverallRating": faker.Random.Int(1, 10000),
"FoodQualityRating": faker.Random.Int(1, 10000),
"PackagingRating": faker.Random.Int(1, 10000),
"ValueRating": faker.Random.Int(1, 10000),
"ServiceRating": faker.Random.Int(1, 10000),
"ReviewTitle": faker.Lorem.Sentence(3),
"ReviewText": faker.Lorem.Paragraph(),
 }
response = await sdk.user_reviews.update(user_reviews_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a user reviews
Use `delete` to remove a user reviews by its ID.
**Example:**
```python
response = await sdk.user_reviews.delete(user_reviews_id)
print(f"user_reviews Deleted: {response}")


```
