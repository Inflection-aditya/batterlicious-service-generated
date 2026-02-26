
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.products.products_model import ProductsCreateModel, ProductsSearchParams, ProductsUpdateModel

class Products:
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

    def create_products(self, data: Dict):
        validated_data = self.validate_dataclass(data, ProductsCreateModel)
        endpoint = "products"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_products_by_id(self, products_id: str):
        if not isinstance(products_id, str):
            raise TypeError(f"Expected 'products_id' to be a string, got {type(products_id).__name__}.")
        endpoint = f'products/{products_id}'
        return self.client.make_request('GET', endpoint)

    def search_products(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, ProductsSearchParams)
        endpoint = 'products/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_products(self, products_id: str, data: Dict):
        if not isinstance(products_id, str):
            raise TypeError(f"Expected 'products_id' to be a string, got {type(products_id).__name__}.")
        validated_data = self.validate_dataclass(data, ProductsUpdateModel)
        endpoint = f'products/{products_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_products(self, products_id: str):
        if not isinstance(products_id, str):
            raise TypeError(f"Expected 'products_id' to be a string, got {type(products_id).__name__}.")
        endpoint = f'products/{products_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_products_operations(client):
        faker = Faker()

        products_create_data = {
                        "ProductName": faker.Person.FullName(),
            "ProductDescription": faker.Lorem.Words(2, 10),
            "ProductImage": faker.Lorem.Paragraph(),
            "Price": faker.Random.Float(1, 100),
            "IsAvailable": faker.Random.Bool(),
            "ProductType": faker.Lorem.Sentence(3),
            "Quantity": faker.Random.Int(1, 10000),
            "Weight": faker.Random.Float(1, 100),
            "FinalPrice": faker.Random.Float(1, 100),
        }

        products_update_data = {
                        "ProductName": faker.Person.FullName(),
            "ProductDescription": faker.Lorem.Words(2, 10),
            "ProductImage": faker.Lorem.Paragraph(),
            "Price": faker.Random.Float(1, 100),
            "IsAvailable": faker.Random.Bool(),
            "ProductType": faker.Lorem.Sentence(3),
            "Quantity": faker.Random.Int(1, 10000),
            "Weight": faker.Random.Float(1, 100),
            "FinalPrice": faker.Random.Float(1, 100),
        }

        search_params = {
                        "ProductName": faker.Person.FullName(),
            "ProductDescription": faker.Lorem.Words(2, 10),
            "ProductImage": faker.Lorem.Paragraph(),
            "Price": faker.Random.Float(1, 100),
            "IsAvailable": faker.Random.Bool(),
            "ProductType": faker.Lorem.Sentence(3),
            "Quantity": faker.Random.Int(1, 10000),
            "Weight": faker.Random.Float(1, 100),
            "FinalPrice": faker.Random.Float(1, 100),
        }

        new_user = client.products.create_products(products_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        products_id = new_user['Data']['id']
        user = client.products.get_products_by_id(products_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.products.search_products(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.products.update_products(products_id, products_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.products.delete_products(products_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

