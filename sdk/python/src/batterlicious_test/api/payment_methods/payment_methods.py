
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.payment_methods.payment_methods_model import PaymentMethodsCreateModel, PaymentMethodsSearchParams, PaymentMethodsUpdateModel

class PaymentMethods:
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

    def create_payment_methods(self, data: Dict):
        validated_data = self.validate_dataclass(data, PaymentMethodsCreateModel)
        endpoint = "payment_methods"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_payment_methods_by_id(self, payment_methods_id: str):
        if not isinstance(payment_methods_id, str):
            raise TypeError(f"Expected 'payment_methods_id' to be a string, got {type(payment_methods_id).__name__}.")
        endpoint = f'payment_methods/{payment_methods_id}'
        return self.client.make_request('GET', endpoint)

    def search_payment_methods(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, PaymentMethodsSearchParams)
        endpoint = 'payment_methods/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_payment_methods(self, payment_methods_id: str, data: Dict):
        if not isinstance(payment_methods_id, str):
            raise TypeError(f"Expected 'payment_methods_id' to be a string, got {type(payment_methods_id).__name__}.")
        validated_data = self.validate_dataclass(data, PaymentMethodsUpdateModel)
        endpoint = f'payment_methods/{payment_methods_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_payment_methods(self, payment_methods_id: str):
        if not isinstance(payment_methods_id, str):
            raise TypeError(f"Expected 'payment_methods_id' to be a string, got {type(payment_methods_id).__name__}.")
        endpoint = f'payment_methods/{payment_methods_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_payment_methods_operations(client):
        faker = Faker()

        payment_methods_create_data = {
                        "UserId": "{{USER_ID}}",
            "MethodType": "upi",
            "MethodName": faker.Person.FullName(),
            "IsDefualt": faker.Random.Bool(),
            "IsActive": faker.Random.Bool(),
        }

        payment_methods_update_data = {
                        "UserId": "{{USER_ID}}",
            "MethodType": "upi",
            "MethodName": faker.Person.FullName(),
            "IsDefualt": faker.Random.Bool(),
            "IsActive": faker.Random.Bool(),
        }

        search_params = {
                        "UserId": "{{USER_ID}}",
            "MethodType": "upi",
            "MethodName": faker.Person.FullName(),
            "IsDefualt": faker.Random.Bool(),
            "IsActive": faker.Random.Bool(),
        }

        new_user = client.payment_methods.create_payment_methods(payment_methods_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        payment_methods_id = new_user['Data']['id']
        user = client.payment_methods.get_payment_methods_by_id(payment_methods_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.payment_methods.search_payment_methods(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.payment_methods.update_payment_methods(payment_methods_id, payment_methods_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.payment_methods.delete_payment_methods(payment_methods_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

