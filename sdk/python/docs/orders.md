# Order Documentation
## Overview


### Order Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `OrderNumber` | `String, required` |  |
| `DeliveryAddressId` | `UUID, required` |  |
| `PaymentMethod` | `Enum, required` |  |
| `DeliveryCharges` | `Float, required` |  |
| `TotalAmount` | `Float, required` |  |
| `PaymentStatus` | `Enum, required` |  |
| `TaxAmount` | `Float, required` |  |
| `DiscountAmount` | `Float, required` |  |
| `SubTotal` | `Float, required` |  |
| `EstimateddeliveryTime` | `DateTime, required` |  |
| `ActualDeliveryTime` | `DateTime, required` |  |
| `CancellationReason` | `String, required` |  |


### Order Update Fields
_No fields available_


### Order Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `OrderNumber` | `String, optional` |  |
| `DeliveryAddressId` | `UUID, optional` |  |
| `OrderStatus` | `Enum, optional` |  |
| `PaymentMethod` | `Enum, optional` |  |
| `DeliveryCharges` | `Float, optional` |  |
| `TotalAmount` | `Float, optional` |  |
| `PaymentStatus` | `Enum, optional` |  |
| `TaxAmount` | `Float, optional` |  |
| `DiscountAmount` | `Float, optional` |  |
| `SubTotal` | `Float, optional` |  |
| `EstimateddeliveryTime` | `DateTime, optional` |  |
| `ActualDeliveryTime` | `DateTime, optional` |  |
| `CancellationReason` | `String, optional` |  |


## How to Use orders Methods
### Creating a orders
Use `create` to add a new orders.
**Example:**
```python
new_data = { "UserId": "{{USER_ID}}",
"OrderNumber": faker.Lorem.Sentence(3),
"DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
"OrderStatus": "Cancelled",
"PaymentMethod": "cash",
"DeliveryCharges": faker.Random.Float(1, 100),
"TotalAmount": faker.Random.Float(1, 100),
"PaymentStatus": "refunded",
"TaxAmount": faker.Random.Float(1, 100),
"DiscountAmount": faker.Random.Float(1, 100),
"SubTotal": faker.Random.Float(1, 100),
"EstimateddeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"ActualDeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"CancellationReason": faker.Lorem.Sentence(3),
 }
response = await sdk.orders.create(new_data)
print(f"Created: {response.data}")


```
### Getting a orders by ID
Use `getById` to retrieve a orders by its ID.
**Example:**
```python
response = await sdk.orders.get_by_id(orders_id)
print(f"orders Details: {response.data}")


```
### Searching for orders
Use `search` to find orders using filters.
**Example:**
```python
query_params = { "UserId": "{{USER_ID}}",
"OrderNumber": faker.Lorem.Sentence(3),
"DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
"OrderStatus": "Shipped",
"PaymentMethod": "card",
"DeliveryCharges": faker.Random.Float(1, 100),
"TotalAmount": faker.Random.Float(1, 100),
"PaymentStatus": "pending",
"TaxAmount": faker.Random.Float(1, 100),
"DiscountAmount": faker.Random.Float(1, 100),
"SubTotal": faker.Random.Float(1, 100),
"EstimateddeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"ActualDeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"CancellationReason": faker.Lorem.Sentence(3),
 }
response = await sdk.orders.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a orders
Use `update` to modify an existing orders.
**Example:**
```python
updated_data = { "UserId": "{{USER_ID}}",
"OrderNumber": faker.Lorem.Sentence(3),
"DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
"OrderStatus": "Cancelled",
"PaymentMethod": "cash",
"DeliveryCharges": faker.Random.Float(1, 100),
"TotalAmount": faker.Random.Float(1, 100),
"PaymentStatus": "refunded",
"TaxAmount": faker.Random.Float(1, 100),
"DiscountAmount": faker.Random.Float(1, 100),
"SubTotal": faker.Random.Float(1, 100),
"EstimateddeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"ActualDeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"CancellationReason": faker.Lorem.Sentence(3),
 }
response = await sdk.orders.update(orders_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a orders
Use `delete` to remove a orders by its ID.
**Example:**
```python
response = await sdk.orders.delete(orders_id)
print(f"orders Deleted: {response}")


```
