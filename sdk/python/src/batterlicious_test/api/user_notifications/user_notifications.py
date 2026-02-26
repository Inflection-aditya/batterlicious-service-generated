
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.user_notifications.user_notifications_model import UserNotificationCreateModel, UserNotificationSearchParams, UserNotificationUpdateModel

class UserNotification:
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

    def create_user_notifications(self, data: Dict):
        validated_data = self.validate_dataclass(data, UserNotificationCreateModel)
        endpoint = "user_notifications"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_user_notifications_by_id(self, user_notifications_id: str):
        if not isinstance(user_notifications_id, str):
            raise TypeError(f"Expected 'user_notifications_id' to be a string, got {type(user_notifications_id).__name__}.")
        endpoint = f'user_notifications/{user_notifications_id}'
        return self.client.make_request('GET', endpoint)

    def search_user_notifications(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, UserNotificationSearchParams)
        endpoint = 'user_notifications/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_user_notifications(self, user_notifications_id: str, data: Dict):
        if not isinstance(user_notifications_id, str):
            raise TypeError(f"Expected 'user_notifications_id' to be a string, got {type(user_notifications_id).__name__}.")
        validated_data = self.validate_dataclass(data, UserNotificationUpdateModel)
        endpoint = f'user_notifications/{user_notifications_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_user_notifications(self, user_notifications_id: str):
        if not isinstance(user_notifications_id, str):
            raise TypeError(f"Expected 'user_notifications_id' to be a string, got {type(user_notifications_id).__name__}.")
        endpoint = f'user_notifications/{user_notifications_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_user_notifications_operations(client):
        faker = Faker()

        user_notifications_create_data = {
                        "UserId": "{{USER_ID}}",
            "NotificationType": "promotion",
            "Title": faker.Lorem.Sentence(3),
            "Message": faker.Lorem.Sentence(3),
            "IsRead": faker.Random.Bool(),
            "IsPushSent": faker.Random.Bool(),
        }

        user_notifications_update_data = {
                        "UserId": "{{USER_ID}}",
            "NotificationType": "promotion",
            "Title": faker.Lorem.Sentence(3),
            "Message": faker.Lorem.Sentence(3),
            "IsRead": faker.Random.Bool(),
            "IsPushSent": faker.Random.Bool(),
        }

        search_params = {
                        "UserId": "{{USER_ID}}",
            "NotificationType": "promotion",
            "Title": faker.Lorem.Sentence(3),
            "Message": faker.Lorem.Sentence(3),
            "IsRead": faker.Random.Bool(),
            "IsPushSent": faker.Random.Bool(),
        }

        new_user = client.user_notifications.create_user_notifications(user_notifications_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        user_notifications_id = new_user['Data']['id']
        user = client.user_notifications.get_user_notifications_by_id(user_notifications_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.user_notifications.search_user_notifications(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.user_notifications.update_user_notifications(user_notifications_id, user_notifications_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.user_notifications.delete_user_notifications(user_notifications_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

