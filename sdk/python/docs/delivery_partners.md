# DeliveryPartner Documentation
## Overview


### DeliveryPartner Creation Fields
| Field | Type | Description |
|---|---|---|
| `PartnerName` | `String, required` |  |
| `PartnerType` | `String, required` |  |
| `Phone` | `String, required` |  |
| `Email` | `String, required` |  |
| `VehicleType` | `String, required` |  |
| `VehicleNo` | `String, required` |  |
| `LicenseNo` | `String, required` |  |
| `CoverageAreas` | `String, required` |  |
| `Rating` | `Integer, required` |  |


### DeliveryPartner Update Fields
_No fields available_


### DeliveryPartner Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `PartnerName` | `String, optional` |  |
| `PartnerType` | `String, optional` |  |
| `Phone` | `String, optional` |  |
| `Email` | `String, optional` |  |
| `VehicleType` | `String, optional` |  |
| `VehicleNo` | `String, optional` |  |
| `LicenseNo` | `String, optional` |  |
| `CoverageAreas` | `String, optional` |  |
| `Rating` | `Integer, optional` |  |


## How to Use delivery partners Methods
### Creating a delivery partners
Use `create` to add a new delivery partners.
**Example:**
```python
new_data = { "PartnerName": faker.Person.FullName(),
"PartnerType": faker.Lorem.Sentence(3),
"Phone": faker.Phone.PhoneNumber("##########"),
"Email": faker.Internet.Email(),
"VehicleType": faker.Lorem.Sentence(3),
"VehicleNo": faker.Lorem.Sentence(3),
"LicenseNo": faker.Lorem.Sentence(3),
"CoverageAreas": faker.Lorem.Sentence(3),
"Rating": faker.Random.Int(1, 10000),
 }
response = await sdk.delivery_partners.create(new_data)
print(f"Created: {response.data}")


```
### Getting a delivery partners by ID
Use `getById` to retrieve a delivery partners by its ID.
**Example:**
```python
response = await sdk.delivery_partners.get_by_id(delivery_partners_id)
print(f"delivery_partners Details: {response.data}")


```
### Searching for delivery partners
Use `search` to find delivery partners using filters.
**Example:**
```python
query_params = { "PartnerName": faker.Person.FullName(),
"PartnerType": faker.Lorem.Sentence(3),
"Phone": faker.Phone.PhoneNumber("##########"),
"Email": faker.Internet.Email(),
"VehicleType": faker.Lorem.Sentence(3),
"VehicleNo": faker.Lorem.Sentence(3),
"LicenseNo": faker.Lorem.Sentence(3),
"CoverageAreas": faker.Lorem.Sentence(3),
"Rating": faker.Random.Int(1, 10000),
 }
response = await sdk.delivery_partners.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a delivery partners
Use `update` to modify an existing delivery_partners.
**Example:**
```python
updated_data = { "PartnerName": faker.Person.FullName(),
"PartnerType": faker.Lorem.Sentence(3),
"Phone": faker.Phone.PhoneNumber("##########"),
"Email": faker.Internet.Email(),
"VehicleType": faker.Lorem.Sentence(3),
"VehicleNo": faker.Lorem.Sentence(3),
"LicenseNo": faker.Lorem.Sentence(3),
"CoverageAreas": faker.Lorem.Sentence(3),
"Rating": faker.Random.Int(1, 10000),
 }
response = await sdk.delivery_partners.update(delivery_partners_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a delivery partners
Use `delete` to remove a delivery partners by its ID.
**Example:**
```python
response = await sdk.delivery_partners.delete(delivery_partners_id)
print(f"delivery_partners Deleted: {response}")


```
