
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.order_histories.order_histories_model import OrderHistoryCreateModel, OrderHistorySearchParams, OrderHistoryUpdateModel

class OrderHistory:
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

    def create_order_histories(self, data: Dict):
        validated_data = self.validate_dataclass(data, OrderHistoryCreateModel)
        endpoint = "order_histories"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_order_histories_by_id(self, order_histories_id: str):
        if not isinstance(order_histories_id, str):
            raise TypeError(f"Expected 'order_histories_id' to be a string, got {type(order_histories_id).__name__}.")
        endpoint = f'order_histories/{order_histories_id}'
        return self.client.make_request('GET', endpoint)

    def search_order_histories(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, OrderHistorySearchParams)
        endpoint = 'order_histories/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_order_histories(self, order_histories_id: str, data: Dict):
        if not isinstance(order_histories_id, str):
            raise TypeError(f"Expected 'order_histories_id' to be a string, got {type(order_histories_id).__name__}.")
        validated_data = self.validate_dataclass(data, OrderHistoryUpdateModel)
        endpoint = f'order_histories/{order_histories_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_order_histories(self, order_histories_id: str):
        if not isinstance(order_histories_id, str):
            raise TypeError(f"Expected 'order_histories_id' to be a string, got {type(order_histories_id).__name__}.")
        endpoint = f'order_histories/{order_histories_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_order_histories_operations(client):
        faker = Faker()

        order_histories_create_data = {
                        "Status": faker.Lorem.Sentence(3),
            "PreviousStatus": faker.Lorem.Sentence(3),
            "StatusNote": faker.Lorem.Sentence(3),
            "UpdatedBy": faker.Lorem.Sentence(3),
        }

        order_histories_update_data = {
                        "Status": faker.Lorem.Sentence(3),
            "PreviousStatus": faker.Lorem.Sentence(3),
            "StatusNote": faker.Lorem.Sentence(3),
            "UpdatedBy": faker.Lorem.Sentence(3),
        }

        search_params = {
                        "Status": faker.Lorem.Sentence(3),
            "PreviousStatus": faker.Lorem.Sentence(3),
            "StatusNote": faker.Lorem.Sentence(3),
            "UpdatedBy": faker.Lorem.Sentence(3),
        }

        new_user = client.order_histories.create_order_histories(order_histories_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        order_histories_id = new_user['Data']['id']
        user = client.order_histories.get_order_histories_by_id(order_histories_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.order_histories.search_order_histories(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.order_histories.update_order_histories(order_histories_id, order_histories_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.order_histories.delete_order_histories(order_histories_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

