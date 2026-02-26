
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.orders.orders_model import OrderCreateModel, OrderSearchParams, OrderUpdateModel

class Order:
    def __init__(self, client):
        self.client = client
        self.faker = Faker()

    def validate_dataclass(self, data: Dict, dataclass_type):
        """
        Validates the input data against the specified dataclass type.
        """
        try:
            instance = dataclass_type(**data)
            return instance
        except TypeError as e:
            raise ValueError(f"Validation failed: {e}")

    def create_orders(self, data: Dict):
        validated_data = self.validate_dataclass(data, OrderCreateModel)
        endpoint = "orders"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_orders_by_id(self, orders_id: str):
        if not isinstance(orders_id, str):
            raise TypeError(f"Expected 'orders_id' to be a string, got {type(orders_id).__name__}.")
        endpoint = f'orders/{orders_id}'
        return self.client.make_request('GET', endpoint)

    def search_orders(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, OrderSearchParams)
        endpoint = 'orders/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_orders(self, orders_id: str, data: Dict):
        if not isinstance(orders_id, str):
            raise TypeError(f"Expected 'orders_id' to be a string, got {type(orders_id).__name__}.")
        validated_data = self.validate_dataclass(data, OrderUpdateModel)
        endpoint = f'orders/{orders_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_orders(self, orders_id: str):
        if not isinstance(orders_id, str):
            raise TypeError(f"Expected 'orders_id' to be a string, got {type(orders_id).__name__}.")
        endpoint = f'orders/{orders_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_orders_operations(client):
        faker = Faker()

        orders_create_data = {
                        "UserId": "{{USER_ID}}",
            "OrderNumber": faker.Lorem.Sentence(3),
            "DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
            "OrderStatus": "Pending",
            "PaymentMethod": "cash",
            "DeliveryCharges": faker.Random.Float(1, 100),
            "TotalAmount": faker.Random.Float(1, 100),
            "PaymentStatus": "failed",
            "TaxAmount": faker.Random.Float(1, 100),
            "DiscountAmount": faker.Random.Float(1, 100),
            "SubTotal": faker.Random.Float(1, 100),
            "EstimateddeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "ActualDeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "CancellationReason": faker.Lorem.Sentence(3),
        }

        orders_update_data = {
                        "UserId": "{{USER_ID}}",
            "OrderNumber": faker.Lorem.Sentence(3),
            "DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
            "OrderStatus": "Pending",
            "PaymentMethod": "cash",
            "DeliveryCharges": faker.Random.Float(1, 100),
            "TotalAmount": faker.Random.Float(1, 100),
            "PaymentStatus": "failed",
            "TaxAmount": faker.Random.Float(1, 100),
            "DiscountAmount": faker.Random.Float(1, 100),
            "SubTotal": faker.Random.Float(1, 100),
            "EstimateddeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "ActualDeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "CancellationReason": faker.Lorem.Sentence(3),
        }

        search_params = {
                        "UserId": "{{USER_ID}}",
            "OrderNumber": faker.Lorem.Sentence(3),
            "DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
            "OrderStatus": "Pending",
            "PaymentMethod": "cash",
            "DeliveryCharges": faker.Random.Float(1, 100),
            "TotalAmount": faker.Random.Float(1, 100),
            "PaymentStatus": "failed",
            "TaxAmount": faker.Random.Float(1, 100),
            "DiscountAmount": faker.Random.Float(1, 100),
            "SubTotal": faker.Random.Float(1, 100),
            "EstimateddeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "ActualDeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "CancellationReason": faker.Lorem.Sentence(3),
        }

        new_user = client.orders.create_orders(orders_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        orders_id = new_user['Data']['id']
        user = client.orders.get_orders_by_id(orders_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.orders.search_orders(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.orders.update_orders(orders_id, orders_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.orders.delete_orders(orders_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

