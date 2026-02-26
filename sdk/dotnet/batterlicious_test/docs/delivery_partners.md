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
```dotnet
var newData = { /* "PartnerName": faker.Name.FullName(),
"PartnerType": faker.Lorem.Sentence(3),
"Phone": faker.Phone.PhoneNumber("##########"),
"Email": faker.Internet.Email(),
"VehicleType": faker.Lorem.Sentence(3),
"VehicleNo": faker.Lorem.Sentence(3),
"LicenseNo": faker.Lorem.Sentence(3),
"CoverageAreas": faker.Lorem.Sentence(3),
"Rating": faker.Random.Int(1, 10000),
 */ };
var response = await sdk.delivery_partners.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a delivery partners by ID
Use `getById` to retrieve a delivery partners by its ID.
**Example:**
```dotnet
var response = await sdk.delivery_partners.GetById(delivery_partnersId);
Console.WriteLine($"delivery_partners Details: response.Data");

```
### Searching for delivery partners
Use `search` to find delivery partners using filters.
**Example:**
```dotnet
var queryParams = { /* "PartnerName": faker.Name.FullName(),
"PartnerType": faker.Lorem.Sentence(3),
"Phone": faker.Phone.PhoneNumber("##########"),
"Email": faker.Internet.Email(),
"VehicleType": faker.Lorem.Sentence(3),
"VehicleNo": faker.Lorem.Sentence(3),
"LicenseNo": faker.Lorem.Sentence(3),
"CoverageAreas": faker.Lorem.Sentence(3),
"Rating": faker.Random.Int(1, 10000),
 */ };
var response = await sdk.delivery_partners.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a delivery partners
Use `update` to modify an existing delivery_partners.
**Example:**
```dotnet
var updatedData = { /* "PartnerName": faker.Name.FullName(),
"PartnerType": faker.Lorem.Sentence(3),
"Phone": faker.Phone.PhoneNumber("##########"),
"Email": faker.Internet.Email(),
"VehicleType": faker.Lorem.Sentence(3),
"VehicleNo": faker.Lorem.Sentence(3),
"LicenseNo": faker.Lorem.Sentence(3),
"CoverageAreas": faker.Lorem.Sentence(3),
"Rating": faker.Random.Int(1, 10000),
 */ };
var response = await sdk.delivery_partners.Update(delivery_partnersId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a delivery partners
Use `delete` to remove a delivery partners by its ID.
**Example:**
```dotnet
var response = await sdk.delivery_partners.Delete(delivery_partnersId);
Console.WriteLine($"delivery_partners Deleted: response");

```
