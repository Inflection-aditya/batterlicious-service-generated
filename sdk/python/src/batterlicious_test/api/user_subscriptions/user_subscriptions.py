
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.user_subscriptions.user_subscriptions_model import UserSubscriptionCreateModel, UserSubscriptionSearchParams, UserSubscriptionUpdateModel

class UserSubscription:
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

    def create_user_subscriptions(self, data: Dict):
        validated_data = self.validate_dataclass(data, UserSubscriptionCreateModel)
        endpoint = "user_subscriptions"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_user_subscriptions_by_id(self, user_subscriptions_id: str):
        if not isinstance(user_subscriptions_id, str):
            raise TypeError(f"Expected 'user_subscriptions_id' to be a string, got {type(user_subscriptions_id).__name__}.")
        endpoint = f'user_subscriptions/{user_subscriptions_id}'
        return self.client.make_request('GET', endpoint)

    def search_user_subscriptions(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, UserSubscriptionSearchParams)
        endpoint = 'user_subscriptions/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_user_subscriptions(self, user_subscriptions_id: str, data: Dict):
        if not isinstance(user_subscriptions_id, str):
            raise TypeError(f"Expected 'user_subscriptions_id' to be a string, got {type(user_subscriptions_id).__name__}.")
        validated_data = self.validate_dataclass(data, UserSubscriptionUpdateModel)
        endpoint = f'user_subscriptions/{user_subscriptions_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_user_subscriptions(self, user_subscriptions_id: str):
        if not isinstance(user_subscriptions_id, str):
            raise TypeError(f"Expected 'user_subscriptions_id' to be a string, got {type(user_subscriptions_id).__name__}.")
        endpoint = f'user_subscriptions/{user_subscriptions_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_user_subscriptions_operations(client):
        faker = Faker()

        user_subscriptions_create_data = {
                        "UserId": "{{USER_ID}}",
            "DeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "Status": "paused",
            "StartDate": faker.Date.Soon(10).ToString("yyyy-MM-dd"),
            "EndDate": faker.Date.Soon(30).ToString("yyyy-MM-dd"),
            "SubscriptionName": faker.Person.FullName(),
            "TotalAmount": faker.Random.Float(1, 100),
        }

        user_subscriptions_update_data = {
                        "UserId": "{{USER_ID}}",
            "DeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "Status": "paused",
            "StartDate": faker.Date.Soon(10).ToString("yyyy-MM-dd"),
            "EndDate": faker.Date.Soon(30).ToString("yyyy-MM-dd"),
            "SubscriptionName": faker.Person.FullName(),
            "TotalAmount": faker.Random.Float(1, 100),
        }

        search_params = {
                        "UserId": "{{USER_ID}}",
            "DeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "Status": "paused",
            "StartDate": faker.Date.Soon(10).ToString("yyyy-MM-dd"),
            "EndDate": faker.Date.Soon(30).ToString("yyyy-MM-dd"),
            "SubscriptionName": faker.Person.FullName(),
            "TotalAmount": faker.Random.Float(1, 100),
        }

        new_user = client.user_subscriptions.create_user_subscriptions(user_subscriptions_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        user_subscriptions_id = new_user['Data']['id']
        user = client.user_subscriptions.get_user_subscriptions_by_id(user_subscriptions_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.user_subscriptions.search_user_subscriptions(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.user_subscriptions.update_user_subscriptions(user_subscriptions_id, user_subscriptions_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.user_subscriptions.delete_user_subscriptions(user_subscriptions_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

