
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.user_reviews.user_reviews_model import UserReviewsCreateModel, UserReviewsSearchParams, UserReviewsUpdateModel

class UserReviews:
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

    def create_user_reviews(self, data: Dict):
        validated_data = self.validate_dataclass(data, UserReviewsCreateModel)
        endpoint = "user_reviews"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_user_reviews_by_id(self, user_reviews_id: str):
        if not isinstance(user_reviews_id, str):
            raise TypeError(f"Expected 'user_reviews_id' to be a string, got {type(user_reviews_id).__name__}.")
        endpoint = f'user_reviews/{user_reviews_id}'
        return self.client.make_request('GET', endpoint)

    def search_user_reviews(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, UserReviewsSearchParams)
        endpoint = 'user_reviews/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_user_reviews(self, user_reviews_id: str, data: Dict):
        if not isinstance(user_reviews_id, str):
            raise TypeError(f"Expected 'user_reviews_id' to be a string, got {type(user_reviews_id).__name__}.")
        validated_data = self.validate_dataclass(data, UserReviewsUpdateModel)
        endpoint = f'user_reviews/{user_reviews_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_user_reviews(self, user_reviews_id: str):
        if not isinstance(user_reviews_id, str):
            raise TypeError(f"Expected 'user_reviews_id' to be a string, got {type(user_reviews_id).__name__}.")
        endpoint = f'user_reviews/{user_reviews_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_user_reviews_operations(client):
        faker = Faker()

        user_reviews_create_data = {
                        "UserId": "{{USER_ID}}",
            "ReviewType": faker.Lorem.Sentence(3),
            "OverallRating": faker.Random.Int(1, 10000),
            "FoodQualityRating": faker.Random.Int(1, 10000),
            "PackagingRating": faker.Random.Int(1, 10000),
            "ValueRating": faker.Random.Int(1, 10000),
            "ServiceRating": faker.Random.Int(1, 10000),
            "ReviewTitle": faker.Lorem.Sentence(3),
            "ReviewText": faker.Lorem.Paragraph(),
        }

        user_reviews_update_data = {
                        "UserId": "{{USER_ID}}",
            "ReviewType": faker.Lorem.Sentence(3),
            "OverallRating": faker.Random.Int(1, 10000),
            "FoodQualityRating": faker.Random.Int(1, 10000),
            "PackagingRating": faker.Random.Int(1, 10000),
            "ValueRating": faker.Random.Int(1, 10000),
            "ServiceRating": faker.Random.Int(1, 10000),
            "ReviewTitle": faker.Lorem.Sentence(3),
            "ReviewText": faker.Lorem.Paragraph(),
        }

        search_params = {
                        "UserId": "{{USER_ID}}",
            "ReviewType": faker.Lorem.Sentence(3),
            "OverallRating": faker.Random.Int(1, 10000),
            "FoodQualityRating": faker.Random.Int(1, 10000),
            "PackagingRating": faker.Random.Int(1, 10000),
            "ValueRating": faker.Random.Int(1, 10000),
            "ServiceRating": faker.Random.Int(1, 10000),
            "ReviewTitle": faker.Lorem.Sentence(3),
            "ReviewText": faker.Lorem.Paragraph(),
        }

        new_user = client.user_reviews.create_user_reviews(user_reviews_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        user_reviews_id = new_user['Data']['id']
        user = client.user_reviews.get_user_reviews_by_id(user_reviews_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.user_reviews.search_user_reviews(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.user_reviews.update_user_reviews(user_reviews_id, user_reviews_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.user_reviews.delete_user_reviews(user_reviews_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

