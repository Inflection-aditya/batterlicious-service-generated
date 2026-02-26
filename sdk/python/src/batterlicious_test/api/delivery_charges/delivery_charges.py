
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.delivery_charges.delivery_charges_model import DeliveryChargesCreateModel, DeliveryChargesSearchParams, DeliveryChargesUpdateModel

class DeliveryCharges:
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

    def create_delivery_charges(self, data: Dict):
        validated_data = self.validate_dataclass(data, DeliveryChargesCreateModel)
        endpoint = "delivery_charges"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_delivery_charges_by_id(self, delivery_charges_id: str):
        if not isinstance(delivery_charges_id, str):
            raise TypeError(f"Expected 'delivery_charges_id' to be a string, got {type(delivery_charges_id).__name__}.")
        endpoint = f'delivery_charges/{delivery_charges_id}'
        return self.client.make_request('GET', endpoint)

    def search_delivery_charges(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, DeliveryChargesSearchParams)
        endpoint = 'delivery_charges/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_delivery_charges(self, delivery_charges_id: str, data: Dict):
        if not isinstance(delivery_charges_id, str):
            raise TypeError(f"Expected 'delivery_charges_id' to be a string, got {type(delivery_charges_id).__name__}.")
        validated_data = self.validate_dataclass(data, DeliveryChargesUpdateModel)
        endpoint = f'delivery_charges/{delivery_charges_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_delivery_charges(self, delivery_charges_id: str):
        if not isinstance(delivery_charges_id, str):
            raise TypeError(f"Expected 'delivery_charges_id' to be a string, got {type(delivery_charges_id).__name__}.")
        endpoint = f'delivery_charges/{delivery_charges_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_delivery_charges_operations(client):
        faker = Faker()

        delivery_charges_create_data = {
                        "ServiceType": faker.Lorem.Sentence(3),
            "MinDistance": faker.Random.Int(1, 10000),
            "MaxDistance": faker.Random.Int(1, 10000),
            "BaseCharge": faker.Random.Float(1, 100),
            "PerKmCharge": faker.Random.Float(1, 100),
        }

        delivery_charges_update_data = {
                        "ServiceType": faker.Lorem.Sentence(3),
            "MinDistance": faker.Random.Int(1, 10000),
            "MaxDistance": faker.Random.Int(1, 10000),
            "BaseCharge": faker.Random.Float(1, 100),
            "PerKmCharge": faker.Random.Float(1, 100),
        }

        search_params = {
                        "ServiceType": faker.Lorem.Sentence(3),
            "MinDistance": faker.Random.Int(1, 10000),
            "MaxDistance": faker.Random.Int(1, 10000),
            "BaseCharge": faker.Random.Float(1, 100),
            "PerKmCharge": faker.Random.Float(1, 100),
        }

        new_user = client.delivery_charges.create_delivery_charges(delivery_charges_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        delivery_charges_id = new_user['Data']['id']
        user = client.delivery_charges.get_delivery_charges_by_id(delivery_charges_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.delivery_charges.search_delivery_charges(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.delivery_charges.update_delivery_charges(delivery_charges_id, delivery_charges_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.delivery_charges.delete_delivery_charges(delivery_charges_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

