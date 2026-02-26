
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.product_variants.product_variants_model import ProductVariantsCreateModel, ProductVariantsSearchParams, ProductVariantsUpdateModel

class ProductVariants:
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

    def create_product_variants(self, data: Dict):
        validated_data = self.validate_dataclass(data, ProductVariantsCreateModel)
        endpoint = "product_variants"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_product_variants_by_id(self, product_variants_id: str):
        if not isinstance(product_variants_id, str):
            raise TypeError(f"Expected 'product_variants_id' to be a string, got {type(product_variants_id).__name__}.")
        endpoint = f'product_variants/{product_variants_id}'
        return self.client.make_request('GET', endpoint)

    def search_product_variants(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, ProductVariantsSearchParams)
        endpoint = 'product_variants/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_product_variants(self, product_variants_id: str, data: Dict):
        if not isinstance(product_variants_id, str):
            raise TypeError(f"Expected 'product_variants_id' to be a string, got {type(product_variants_id).__name__}.")
        validated_data = self.validate_dataclass(data, ProductVariantsUpdateModel)
        endpoint = f'product_variants/{product_variants_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_product_variants(self, product_variants_id: str):
        if not isinstance(product_variants_id, str):
            raise TypeError(f"Expected 'product_variants_id' to be a string, got {type(product_variants_id).__name__}.")
        endpoint = f'product_variants/{product_variants_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_product_variants_operations(client):
        faker = Faker()

        product_variants_create_data = {
                        "VariantName": faker.Person.FullName(),
            "VariantType": faker.Lorem.Sentence(3),
            "PriceAdjustments": faker.Lorem.Sentence(3),
            "StockQuantity": faker.Random.Int(1, 10000),
        }

        product_variants_update_data = {
                        "VariantName": faker.Person.FullName(),
            "VariantType": faker.Lorem.Sentence(3),
            "PriceAdjustments": faker.Lorem.Sentence(3),
            "StockQuantity": faker.Random.Int(1, 10000),
        }

        search_params = {
                        "VariantName": faker.Person.FullName(),
            "VariantType": faker.Lorem.Sentence(3),
            "PriceAdjustments": faker.Lorem.Sentence(3),
            "StockQuantity": faker.Random.Int(1, 10000),
        }

        new_user = client.product_variants.create_product_variants(product_variants_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        product_variants_id = new_user['Data']['id']
        user = client.product_variants.get_product_variants_by_id(product_variants_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.product_variants.search_product_variants(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.product_variants.update_product_variants(product_variants_id, product_variants_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.product_variants.delete_product_variants(product_variants_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

