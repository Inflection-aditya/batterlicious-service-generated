# Vendors Documentation
## Overview


### Vendors Creation Fields
| Field | Type | Description |
|---|---|---|
| `BusinessName` | `String, required` |  |
| `BusinessType` | `String, required` |  |
| `Description` | `String, required` |  |
| `Logo` | `String, required` |  |
| `ContactPhone` | `String, required` |  |
| `ContactEmail` | `String, required` |  |
| `OpeningHours` | `String, required` |  |
| `Rating` | `Integer, required` |  |


### Vendors Update Fields
_No fields available_


### Vendors Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `BusinessName` | `String, optional` |  |
| `BusinessType` | `String, optional` |  |
| `Description` | `String, optional` |  |
| `Logo` | `String, optional` |  |
| `ContactPhone` | `String, optional` |  |
| `ContactEmail` | `String, optional` |  |
| `OpeningHours` | `String, optional` |  |
| `Rating` | `Integer, optional` |  |


## How to Use vendors Methods
### Creating a vendors
Use `create` to add a new vendors.
**Example:**
```python
new_data = { "BusinessName": faker.Person.FullName(),
"BusinessType": faker.Lorem.Sentence(3),
"Description": faker.Lorem.Words(2, 10),
"Logo": faker.Lorem.Sentence(3),
"ContactPhone": faker.Phone.PhoneNumber("##########"),
"ContactEmail": faker.Internet.Email(),
"OpeningHours": faker.Lorem.Sentence(3),
"Rating": faker.Random.Int(1, 10000),
 }
response = await sdk.vendors.create(new_data)
print(f"Created: {response.data}")


```
### Getting a vendors by ID
Use `getById` to retrieve a vendors by its ID.
**Example:**
```python
response = await sdk.vendors.get_by_id(vendors_id)
print(f"vendors Details: {response.data}")


```
### Searching for vendors
Use `search` to find vendors using filters.
**Example:**
```python
query_params = { "BusinessName": faker.Person.FullName(),
"BusinessType": faker.Lorem.Sentence(3),
"Description": faker.Lorem.Words(2, 10),
"Logo": faker.Lorem.Sentence(3),
"ContactPhone": faker.Phone.PhoneNumber("##########"),
"ContactEmail": faker.Internet.Email(),
"OpeningHours": faker.Lorem.Sentence(3),
"Rating": faker.Random.Int(1, 10000),
 }
response = await sdk.vendors.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a vendors
Use `update` to modify an existing vendors.
**Example:**
```python
updated_data = { "BusinessName": faker.Person.FullName(),
"BusinessType": faker.Lorem.Sentence(3),
"Description": faker.Lorem.Words(2, 10),
"Logo": faker.Lorem.Sentence(3),
"ContactPhone": faker.Phone.PhoneNumber("##########"),
"ContactEmail": faker.Internet.Email(),
"OpeningHours": faker.Lorem.Sentence(3),
"Rating": faker.Random.Int(1, 10000),
 }
response = await sdk.vendors.update(vendors_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a vendors
Use `delete` to remove a vendors by its ID.
**Example:**
```python
response = await sdk.vendors.delete(vendors_id)
print(f"vendors Deleted: {response}")


```
