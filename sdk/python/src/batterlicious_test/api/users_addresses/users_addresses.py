
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.users_addresses.users_addresses_model import UsersAddressCreateModel, UsersAddressSearchParams, UsersAddressUpdateModel

class UsersAddress:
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

    def create_users_addresses(self, data: Dict):
        validated_data = self.validate_dataclass(data, UsersAddressCreateModel)
        endpoint = "users_addresses"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_users_addresses_by_id(self, users_addresses_id: str):
        if not isinstance(users_addresses_id, str):
            raise TypeError(f"Expected 'users_addresses_id' to be a string, got {type(users_addresses_id).__name__}.")
        endpoint = f'users_addresses/{users_addresses_id}'
        return self.client.make_request('GET', endpoint)

    def search_users_addresses(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, UsersAddressSearchParams)
        endpoint = 'users_addresses/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_users_addresses(self, users_addresses_id: str, data: Dict):
        if not isinstance(users_addresses_id, str):
            raise TypeError(f"Expected 'users_addresses_id' to be a string, got {type(users_addresses_id).__name__}.")
        validated_data = self.validate_dataclass(data, UsersAddressUpdateModel)
        endpoint = f'users_addresses/{users_addresses_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_users_addresses(self, users_addresses_id: str):
        if not isinstance(users_addresses_id, str):
            raise TypeError(f"Expected 'users_addresses_id' to be a string, got {type(users_addresses_id).__name__}.")
        endpoint = f'users_addresses/{users_addresses_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_users_addresses_operations(client):
        faker = Faker()

        users_addresses_create_data = {
                        "UserId": "{{USER_ID}}",
            "AddressType": "other",
            "AddressLine1": faker.Address.FullAddress(),
            "City": faker.Address.City(),
            "PostalCode": faker.Lorem.Sentence(3),
            "IsDefault": faker.Random.Bool(),
            "AddressLine2": faker.Address.FullAddress(),
            "State": faker.Address.State(),
        }

        users_addresses_update_data = {
                        "UserId": "{{USER_ID}}",
            "AddressType": "other",
            "AddressLine1": faker.Address.FullAddress(),
            "City": faker.Address.City(),
            "PostalCode": faker.Lorem.Sentence(3),
            "IsDefault": faker.Random.Bool(),
            "AddressLine2": faker.Address.FullAddress(),
            "State": faker.Address.State(),
        }

        search_params = {
                        "UserId": "{{USER_ID}}",
            "AddressType": "other",
            "AddressLine1": faker.Address.FullAddress(),
            "City": faker.Address.City(),
            "PostalCode": faker.Lorem.Sentence(3),
            "IsDefault": faker.Random.Bool(),
            "AddressLine2": faker.Address.FullAddress(),
            "State": faker.Address.State(),
        }

        new_user = client.users_addresses.create_users_addresses(users_addresses_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        users_addresses_id = new_user['Data']['id']
        user = client.users_addresses.get_users_addresses_by_id(users_addresses_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.users_addresses.search_users_addresses(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.users_addresses.update_users_addresses(users_addresses_id, users_addresses_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.users_addresses.delete_users_addresses(users_addresses_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

