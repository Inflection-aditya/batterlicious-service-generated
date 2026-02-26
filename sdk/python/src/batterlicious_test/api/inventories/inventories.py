
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.inventories.inventories_model import InventoryCreateModel, InventorySearchParams, InventoryUpdateModel

class Inventory:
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

    def create_inventories(self, data: Dict):
        validated_data = self.validate_dataclass(data, InventoryCreateModel)
        endpoint = "inventories"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_inventories_by_id(self, inventories_id: str):
        if not isinstance(inventories_id, str):
            raise TypeError(f"Expected 'inventories_id' to be a string, got {type(inventories_id).__name__}.")
        endpoint = f'inventories/{inventories_id}'
        return self.client.make_request('GET', endpoint)

    def search_inventories(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, InventorySearchParams)
        endpoint = 'inventories/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_inventories(self, inventories_id: str, data: Dict):
        if not isinstance(inventories_id, str):
            raise TypeError(f"Expected 'inventories_id' to be a string, got {type(inventories_id).__name__}.")
        validated_data = self.validate_dataclass(data, InventoryUpdateModel)
        endpoint = f'inventories/{inventories_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_inventories(self, inventories_id: str):
        if not isinstance(inventories_id, str):
            raise TypeError(f"Expected 'inventories_id' to be a string, got {type(inventories_id).__name__}.")
        endpoint = f'inventories/{inventories_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_inventories_operations(client):
        faker = Faker()

        inventories_create_data = {
                        "ChangeType": "Adjustment",
            "QuantityChange": faker.Random.Int(1, 10000),
            "QuantityBefore": faker.Random.Int(1, 10000),
            "QuantityAfter": faker.Random.Int(1, 10000),
            "ReferenceType": "Order",
            "Notes": faker.Lorem.Sentence(3),
        }

        inventories_update_data = {
                        "ChangeType": "Adjustment",
            "QuantityChange": faker.Random.Int(1, 10000),
            "QuantityBefore": faker.Random.Int(1, 10000),
            "QuantityAfter": faker.Random.Int(1, 10000),
            "ReferenceType": "Order",
            "Notes": faker.Lorem.Sentence(3),
        }

        search_params = {
                        "ChangeType": "Adjustment",
            "QuantityChange": faker.Random.Int(1, 10000),
            "QuantityBefore": faker.Random.Int(1, 10000),
            "QuantityAfter": faker.Random.Int(1, 10000),
            "ReferenceType": "Order",
            "Notes": faker.Lorem.Sentence(3),
        }

        new_user = client.inventories.create_inventories(inventories_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        inventories_id = new_user['Data']['id']
        user = client.inventories.get_inventories_by_id(inventories_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.inventories.search_inventories(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.inventories.update_inventories(inventories_id, inventories_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.inventories.delete_inventories(inventories_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

