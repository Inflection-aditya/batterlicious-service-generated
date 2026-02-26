
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.discount_usages.discount_usages_model import DiscountUsageCreateModel, DiscountUsageSearchParams, DiscountUsageUpdateModel

class DiscountUsage:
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

    def create_discount_usages(self, data: Dict):
        validated_data = self.validate_dataclass(data, DiscountUsageCreateModel)
        endpoint = "discount_usages"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_discount_usages_by_id(self, discount_usages_id: str):
        if not isinstance(discount_usages_id, str):
            raise TypeError(f"Expected 'discount_usages_id' to be a string, got {type(discount_usages_id).__name__}.")
        endpoint = f'discount_usages/{discount_usages_id}'
        return self.client.make_request('GET', endpoint)

    def search_discount_usages(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, DiscountUsageSearchParams)
        endpoint = 'discount_usages/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_discount_usages(self, discount_usages_id: str, data: Dict):
        if not isinstance(discount_usages_id, str):
            raise TypeError(f"Expected 'discount_usages_id' to be a string, got {type(discount_usages_id).__name__}.")
        validated_data = self.validate_dataclass(data, DiscountUsageUpdateModel)
        endpoint = f'discount_usages/{discount_usages_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_discount_usages(self, discount_usages_id: str):
        if not isinstance(discount_usages_id, str):
            raise TypeError(f"Expected 'discount_usages_id' to be a string, got {type(discount_usages_id).__name__}.")
        endpoint = f'discount_usages/{discount_usages_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_discount_usages_operations(client):
        faker = Faker()

        discount_usages_create_data = {
                        "DiscountAmount": faker.Random.Float(1, 100),
            "UsedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
        }

        discount_usages_update_data = {
                        "DiscountAmount": faker.Random.Float(1, 100),
            "UsedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
        }

        search_params = {
                        "DiscountAmount": faker.Random.Float(1, 100),
            "UsedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
        }

        new_user = client.discount_usages.create_discount_usages(discount_usages_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        discount_usages_id = new_user['Data']['id']
        user = client.discount_usages.get_discount_usages_by_id(discount_usages_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.discount_usages.search_discount_usages(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.discount_usages.update_discount_usages(discount_usages_id, discount_usages_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.discount_usages.delete_discount_usages(discount_usages_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

