
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.order_items.order_items_model import OrderItemsCreateModel, OrderItemsSearchParams, OrderItemsUpdateModel

class OrderItems:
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

    def create_order_items(self, data: Dict):
        validated_data = self.validate_dataclass(data, OrderItemsCreateModel)
        endpoint = "order_items"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_order_items_by_id(self, order_items_id: str):
        if not isinstance(order_items_id, str):
            raise TypeError(f"Expected 'order_items_id' to be a string, got {type(order_items_id).__name__}.")
        endpoint = f'order_items/{order_items_id}'
        return self.client.make_request('GET', endpoint)

    def search_order_items(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, OrderItemsSearchParams)
        endpoint = 'order_items/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_order_items(self, order_items_id: str, data: Dict):
        if not isinstance(order_items_id, str):
            raise TypeError(f"Expected 'order_items_id' to be a string, got {type(order_items_id).__name__}.")
        validated_data = self.validate_dataclass(data, OrderItemsUpdateModel)
        endpoint = f'order_items/{order_items_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_order_items(self, order_items_id: str):
        if not isinstance(order_items_id, str):
            raise TypeError(f"Expected 'order_items_id' to be a string, got {type(order_items_id).__name__}.")
        endpoint = f'order_items/{order_items_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_order_items_operations(client):
        faker = Faker()

        order_items_create_data = {
                        "Quantity": faker.Random.Int(1, 10000),
            "UnitPrice": faker.Random.Float(1, 100),
            "TotalPrice": faker.Random.Float(1, 100),
            "ItemName": faker.Person.FullName(),
        }

        order_items_update_data = {
                        "Quantity": faker.Random.Int(1, 10000),
            "UnitPrice": faker.Random.Float(1, 100),
            "TotalPrice": faker.Random.Float(1, 100),
            "ItemName": faker.Person.FullName(),
        }

        search_params = {
                        "Quantity": faker.Random.Int(1, 10000),
            "UnitPrice": faker.Random.Float(1, 100),
            "TotalPrice": faker.Random.Float(1, 100),
            "ItemName": faker.Person.FullName(),
        }

        new_user = client.order_items.create_order_items(order_items_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        order_items_id = new_user['Data']['id']
        user = client.order_items.get_order_items_by_id(order_items_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.order_items.search_order_items(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.order_items.update_order_items(order_items_id, order_items_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.order_items.delete_order_items(order_items_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

