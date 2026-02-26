
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.vendors.vendors_model import VendorsCreateModel, VendorsSearchParams, VendorsUpdateModel

class Vendors:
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

    def create_vendors(self, data: Dict):
        validated_data = self.validate_dataclass(data, VendorsCreateModel)
        endpoint = "vendors"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_vendors_by_id(self, vendors_id: str):
        if not isinstance(vendors_id, str):
            raise TypeError(f"Expected 'vendors_id' to be a string, got {type(vendors_id).__name__}.")
        endpoint = f'vendors/{vendors_id}'
        return self.client.make_request('GET', endpoint)

    def search_vendors(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, VendorsSearchParams)
        endpoint = 'vendors/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_vendors(self, vendors_id: str, data: Dict):
        if not isinstance(vendors_id, str):
            raise TypeError(f"Expected 'vendors_id' to be a string, got {type(vendors_id).__name__}.")
        validated_data = self.validate_dataclass(data, VendorsUpdateModel)
        endpoint = f'vendors/{vendors_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_vendors(self, vendors_id: str):
        if not isinstance(vendors_id, str):
            raise TypeError(f"Expected 'vendors_id' to be a string, got {type(vendors_id).__name__}.")
        endpoint = f'vendors/{vendors_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_vendors_operations(client):
        faker = Faker()

        vendors_create_data = {
                        "BusinessName": faker.Person.FullName(),
            "BusinessType": faker.Lorem.Sentence(3),
            "Description": faker.Lorem.Words(2, 10),
            "Logo": faker.Lorem.Sentence(3),
            "ContactPhone": faker.Phone.PhoneNumber("##########"),
            "ContactEmail": faker.Internet.Email(),
            "OpeningHours": faker.Lorem.Sentence(3),
            "Rating": faker.Random.Int(1, 10000),
        }

        vendors_update_data = {
                        "BusinessName": faker.Person.FullName(),
            "BusinessType": faker.Lorem.Sentence(3),
            "Description": faker.Lorem.Words(2, 10),
            "Logo": faker.Lorem.Sentence(3),
            "ContactPhone": faker.Phone.PhoneNumber("##########"),
            "ContactEmail": faker.Internet.Email(),
            "OpeningHours": faker.Lorem.Sentence(3),
            "Rating": faker.Random.Int(1, 10000),
        }

        search_params = {
                        "BusinessName": faker.Person.FullName(),
            "BusinessType": faker.Lorem.Sentence(3),
            "Description": faker.Lorem.Words(2, 10),
            "Logo": faker.Lorem.Sentence(3),
            "ContactPhone": faker.Phone.PhoneNumber("##########"),
            "ContactEmail": faker.Internet.Email(),
            "OpeningHours": faker.Lorem.Sentence(3),
            "Rating": faker.Random.Int(1, 10000),
        }

        new_user = client.vendors.create_vendors(vendors_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        vendors_id = new_user['Data']['id']
        user = client.vendors.get_vendors_by_id(vendors_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.vendors.search_vendors(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.vendors.update_vendors(vendors_id, vendors_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.vendors.delete_vendors(vendors_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

