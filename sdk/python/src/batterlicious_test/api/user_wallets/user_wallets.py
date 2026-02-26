
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.user_wallets.user_wallets_model import UserWalletsCreateModel, UserWalletsSearchParams, UserWalletsUpdateModel

class UserWallets:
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

    def create_user_wallets(self, data: Dict):
        validated_data = self.validate_dataclass(data, UserWalletsCreateModel)
        endpoint = "user_wallets"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_user_wallets_by_id(self, user_wallets_id: str):
        if not isinstance(user_wallets_id, str):
            raise TypeError(f"Expected 'user_wallets_id' to be a string, got {type(user_wallets_id).__name__}.")
        endpoint = f'user_wallets/{user_wallets_id}'
        return self.client.make_request('GET', endpoint)

    def search_user_wallets(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, UserWalletsSearchParams)
        endpoint = 'user_wallets/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_user_wallets(self, user_wallets_id: str, data: Dict):
        if not isinstance(user_wallets_id, str):
            raise TypeError(f"Expected 'user_wallets_id' to be a string, got {type(user_wallets_id).__name__}.")
        validated_data = self.validate_dataclass(data, UserWalletsUpdateModel)
        endpoint = f'user_wallets/{user_wallets_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_user_wallets(self, user_wallets_id: str):
        if not isinstance(user_wallets_id, str):
            raise TypeError(f"Expected 'user_wallets_id' to be a string, got {type(user_wallets_id).__name__}.")
        endpoint = f'user_wallets/{user_wallets_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_user_wallets_operations(client):
        faker = Faker()

        user_wallets_create_data = {
                        "UserId": "{{USER_ID}}",
            "Balance": faker.Random.Float(1, 100),
        }

        user_wallets_update_data = {
                        "UserId": "{{USER_ID}}",
            "Balance": faker.Random.Float(1, 100),
        }

        search_params = {
                        "UserId": "{{USER_ID}}",
            "Balance": faker.Random.Float(1, 100),
        }

        new_user = client.user_wallets.create_user_wallets(user_wallets_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        user_wallets_id = new_user['Data']['id']
        user = client.user_wallets.get_user_wallets_by_id(user_wallets_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.user_wallets.search_user_wallets(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.user_wallets.update_user_wallets(user_wallets_id, user_wallets_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.user_wallets.delete_user_wallets(user_wallets_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

