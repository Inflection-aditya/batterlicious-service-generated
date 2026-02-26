
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.discounts.discounts_model import DiscountsCreateModel, DiscountsSearchParams, DiscountsUpdateModel

class Discounts:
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

    def create_discounts(self, data: Dict):
        validated_data = self.validate_dataclass(data, DiscountsCreateModel)
        endpoint = "discounts"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_discounts_by_id(self, discounts_id: str):
        if not isinstance(discounts_id, str):
            raise TypeError(f"Expected 'discounts_id' to be a string, got {type(discounts_id).__name__}.")
        endpoint = f'discounts/{discounts_id}'
        return self.client.make_request('GET', endpoint)

    def search_discounts(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, DiscountsSearchParams)
        endpoint = 'discounts/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_discounts(self, discounts_id: str, data: Dict):
        if not isinstance(discounts_id, str):
            raise TypeError(f"Expected 'discounts_id' to be a string, got {type(discounts_id).__name__}.")
        validated_data = self.validate_dataclass(data, DiscountsUpdateModel)
        endpoint = f'discounts/{discounts_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_discounts(self, discounts_id: str):
        if not isinstance(discounts_id, str):
            raise TypeError(f"Expected 'discounts_id' to be a string, got {type(discounts_id).__name__}.")
        endpoint = f'discounts/{discounts_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_discounts_operations(client):
        faker = Faker()

        discounts_create_data = {
                        "DiscountName": faker.Person.FullName(),
            "DiscountType": "FlatAmount",
            "DiscountValue": faker.Random.Int(1, 10000),
            "MaxDiscountAmount": faker.Random.Float(1, 100),
            "MinPurchaseAmount": faker.Random.Float(1, 100),
            "ApplicableTo": faker.Lorem.Sentence(3),
            "CounponCode": faker.Lorem.Sentence(3),
            "UsageLimit": faker.Random.Int(1, 10000),
            "ValidFrom": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "ValidTo": faker.Lorem.Sentence(3),
        }

        discounts_update_data = {
                        "DiscountName": faker.Person.FullName(),
            "DiscountType": "FlatAmount",
            "DiscountValue": faker.Random.Int(1, 10000),
            "MaxDiscountAmount": faker.Random.Float(1, 100),
            "MinPurchaseAmount": faker.Random.Float(1, 100),
            "ApplicableTo": faker.Lorem.Sentence(3),
            "CounponCode": faker.Lorem.Sentence(3),
            "UsageLimit": faker.Random.Int(1, 10000),
            "ValidFrom": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "ValidTo": faker.Lorem.Sentence(3),
        }

        search_params = {
                        "DiscountName": faker.Person.FullName(),
            "DiscountType": "FlatAmount",
            "DiscountValue": faker.Random.Int(1, 10000),
            "MaxDiscountAmount": faker.Random.Float(1, 100),
            "MinPurchaseAmount": faker.Random.Float(1, 100),
            "ApplicableTo": faker.Lorem.Sentence(3),
            "CounponCode": faker.Lorem.Sentence(3),
            "UsageLimit": faker.Random.Int(1, 10000),
            "ValidFrom": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "ValidTo": faker.Lorem.Sentence(3),
        }

        new_user = client.discounts.create_discounts(discounts_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        discounts_id = new_user['Data']['id']
        user = client.discounts.get_discounts_by_id(discounts_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.discounts.search_discounts(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.discounts.update_discounts(discounts_id, discounts_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.discounts.delete_discounts(discounts_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

