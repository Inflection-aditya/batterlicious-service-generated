
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.subscription_plans.subscription_plans_model import SubscriptionPlanCreateModel, SubscriptionPlanSearchParams, SubscriptionPlanUpdateModel

class SubscriptionPlan:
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

    def create_subscription_plans(self, data: Dict):
        validated_data = self.validate_dataclass(data, SubscriptionPlanCreateModel)
        endpoint = "subscription_plans"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_subscription_plans_by_id(self, subscription_plans_id: str):
        if not isinstance(subscription_plans_id, str):
            raise TypeError(f"Expected 'subscription_plans_id' to be a string, got {type(subscription_plans_id).__name__}.")
        endpoint = f'subscription_plans/{subscription_plans_id}'
        return self.client.make_request('GET', endpoint)

    def search_subscription_plans(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, SubscriptionPlanSearchParams)
        endpoint = 'subscription_plans/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_subscription_plans(self, subscription_plans_id: str, data: Dict):
        if not isinstance(subscription_plans_id, str):
            raise TypeError(f"Expected 'subscription_plans_id' to be a string, got {type(subscription_plans_id).__name__}.")
        validated_data = self.validate_dataclass(data, SubscriptionPlanUpdateModel)
        endpoint = f'subscription_plans/{subscription_plans_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_subscription_plans(self, subscription_plans_id: str):
        if not isinstance(subscription_plans_id, str):
            raise TypeError(f"Expected 'subscription_plans_id' to be a string, got {type(subscription_plans_id).__name__}.")
        endpoint = f'subscription_plans/{subscription_plans_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_subscription_plans_operations(client):
        faker = Faker()

        subscription_plans_create_data = {
                        "PlanName": faker.Person.FullName(),
            "Description": faker.Lorem.Words(2, 10),
            "Duration": faker.Random.Int(1, 10000),
            "PricePerDay": faker.Random.Float(1, 100),
            "TotalPrice": faker.Random.Float(1, 100),
        }

        subscription_plans_update_data = {
                        "PlanName": faker.Person.FullName(),
            "Description": faker.Lorem.Words(2, 10),
            "Duration": faker.Random.Int(1, 10000),
            "PricePerDay": faker.Random.Float(1, 100),
            "TotalPrice": faker.Random.Float(1, 100),
        }

        search_params = {
                        "PlanName": faker.Person.FullName(),
            "Description": faker.Lorem.Words(2, 10),
            "Duration": faker.Random.Int(1, 10000),
            "PricePerDay": faker.Random.Float(1, 100),
            "TotalPrice": faker.Random.Float(1, 100),
        }

        new_user = client.subscription_plans.create_subscription_plans(subscription_plans_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        subscription_plans_id = new_user['Data']['id']
        user = client.subscription_plans.get_subscription_plans_by_id(subscription_plans_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.subscription_plans.search_subscription_plans(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.subscription_plans.update_subscription_plans(subscription_plans_id, subscription_plans_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.subscription_plans.delete_subscription_plans(subscription_plans_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

