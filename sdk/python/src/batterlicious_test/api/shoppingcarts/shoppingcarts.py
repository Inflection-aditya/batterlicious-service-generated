
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.shoppingcarts.shoppingcarts_model import ShoppingcartCreateModel, ShoppingcartSearchParams, ShoppingcartUpdateModel

class Shoppingcart:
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

    def create_shoppingcarts(self, data: Dict):
        validated_data = self.validate_dataclass(data, ShoppingcartCreateModel)
        endpoint = "shoppingcarts"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_shoppingcarts_by_id(self, shoppingcarts_id: str):
        if not isinstance(shoppingcarts_id, str):
            raise TypeError(f"Expected 'shoppingcarts_id' to be a string, got {type(shoppingcarts_id).__name__}.")
        endpoint = f'shoppingcarts/{shoppingcarts_id}'
        return self.client.make_request('GET', endpoint)

    def search_shoppingcarts(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, ShoppingcartSearchParams)
        endpoint = 'shoppingcarts/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_shoppingcarts(self, shoppingcarts_id: str, data: Dict):
        if not isinstance(shoppingcarts_id, str):
            raise TypeError(f"Expected 'shoppingcarts_id' to be a string, got {type(shoppingcarts_id).__name__}.")
        validated_data = self.validate_dataclass(data, ShoppingcartUpdateModel)
        endpoint = f'shoppingcarts/{shoppingcarts_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_shoppingcarts(self, shoppingcarts_id: str):
        if not isinstance(shoppingcarts_id, str):
            raise TypeError(f"Expected 'shoppingcarts_id' to be a string, got {type(shoppingcarts_id).__name__}.")
        endpoint = f'shoppingcarts/{shoppingcarts_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_shoppingcarts_operations(client):
        faker = Faker()

        shoppingcarts_create_data = {
                        "UserId": "{{USER_ID}}",
            "Quantity": faker.Random.Int(1, 10000),
            "UnitPrice": faker.Random.Float(1, 100),
            "SpecialInstructions": faker.Lorem.Sentence(3),
            "AddedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
        }

        shoppingcarts_update_data = {
                        "UserId": "{{USER_ID}}",
            "Quantity": faker.Random.Int(1, 10000),
            "UnitPrice": faker.Random.Float(1, 100),
            "SpecialInstructions": faker.Lorem.Sentence(3),
            "AddedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
        }

        search_params = {
                        "UserId": "{{USER_ID}}",
            "Quantity": faker.Random.Int(1, 10000),
            "UnitPrice": faker.Random.Float(1, 100),
            "SpecialInstructions": faker.Lorem.Sentence(3),
            "AddedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
        }

        new_user = client.shoppingcarts.create_shoppingcarts(shoppingcarts_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        shoppingcarts_id = new_user['Data']['id']
        user = client.shoppingcarts.get_shoppingcarts_by_id(shoppingcarts_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.shoppingcarts.search_shoppingcarts(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.shoppingcarts.update_shoppingcarts(shoppingcarts_id, shoppingcarts_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.shoppingcarts.delete_shoppingcarts(shoppingcarts_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

