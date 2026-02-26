
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.product_categories.product_categories_model import ProductCategoriesCreateModel, ProductCategoriesSearchParams, ProductCategoriesUpdateModel

class ProductCategories:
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

    def create_product_categories(self, data: Dict):
        validated_data = self.validate_dataclass(data, ProductCategoriesCreateModel)
        endpoint = "product_categories"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_product_categories_by_id(self, product_categories_id: str):
        if not isinstance(product_categories_id, str):
            raise TypeError(f"Expected 'product_categories_id' to be a string, got {type(product_categories_id).__name__}.")
        endpoint = f'product_categories/{product_categories_id}'
        return self.client.make_request('GET', endpoint)

    def search_product_categories(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, ProductCategoriesSearchParams)
        endpoint = 'product_categories/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_product_categories(self, product_categories_id: str, data: Dict):
        if not isinstance(product_categories_id, str):
            raise TypeError(f"Expected 'product_categories_id' to be a string, got {type(product_categories_id).__name__}.")
        validated_data = self.validate_dataclass(data, ProductCategoriesUpdateModel)
        endpoint = f'product_categories/{product_categories_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_product_categories(self, product_categories_id: str):
        if not isinstance(product_categories_id, str):
            raise TypeError(f"Expected 'product_categories_id' to be a string, got {type(product_categories_id).__name__}.")
        endpoint = f'product_categories/{product_categories_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_product_categories_operations(client):
        faker = Faker()

        product_categories_create_data = {
                        "CategoryName": faker.Person.FullName(),
            "CategoryImage": faker.Lorem.Paragraph(),
            "IsActive": faker.Random.Bool(),
        }

        product_categories_update_data = {
                        "CategoryName": faker.Person.FullName(),
            "CategoryImage": faker.Lorem.Paragraph(),
            "IsActive": faker.Random.Bool(),
        }

        search_params = {
                        "CategoryName": faker.Person.FullName(),
            "CategoryImage": faker.Lorem.Paragraph(),
            "IsActive": faker.Random.Bool(),
        }

        new_user = client.product_categories.create_product_categories(product_categories_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        product_categories_id = new_user['Data']['id']
        user = client.product_categories.get_product_categories_by_id(product_categories_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.product_categories.search_product_categories(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.product_categories.update_product_categories(product_categories_id, product_categories_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.product_categories.delete_product_categories(product_categories_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

