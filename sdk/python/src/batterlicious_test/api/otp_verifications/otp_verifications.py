
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.otp_verifications.otp_verifications_model import OtpVerificationCreateModel, OtpVerificationSearchParams, OtpVerificationUpdateModel

class OtpVerification:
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

    def create_otp_verifications(self, data: Dict):
        validated_data = self.validate_dataclass(data, OtpVerificationCreateModel)
        endpoint = "otp_verifications"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_otp_verifications_by_id(self, otp_verifications_id: str):
        if not isinstance(otp_verifications_id, str):
            raise TypeError(f"Expected 'otp_verifications_id' to be a string, got {type(otp_verifications_id).__name__}.")
        endpoint = f'otp_verifications/{otp_verifications_id}'
        return self.client.make_request('GET', endpoint)

    def search_otp_verifications(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, OtpVerificationSearchParams)
        endpoint = 'otp_verifications/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_otp_verifications(self, otp_verifications_id: str, data: Dict):
        if not isinstance(otp_verifications_id, str):
            raise TypeError(f"Expected 'otp_verifications_id' to be a string, got {type(otp_verifications_id).__name__}.")
        validated_data = self.validate_dataclass(data, OtpVerificationUpdateModel)
        endpoint = f'otp_verifications/{otp_verifications_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_otp_verifications(self, otp_verifications_id: str):
        if not isinstance(otp_verifications_id, str):
            raise TypeError(f"Expected 'otp_verifications_id' to be a string, got {type(otp_verifications_id).__name__}.")
        endpoint = f'otp_verifications/{otp_verifications_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_otp_verifications_operations(client):
        faker = Faker()

        otp_verifications_create_data = {
                        "Phone": faker.Phone.PhoneNumber("##########"),
            "Otp": faker.Random.AlphaNumeric(6),
            "Purpose": "Registration",
            "IsVerified": faker.Random.Bool(),
            "Attempts": faker.Random.Int(1, 10000),
            "ExpiresAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "VerifiedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
        }

        otp_verifications_update_data = {
                        "Phone": faker.Phone.PhoneNumber("##########"),
            "Otp": faker.Random.AlphaNumeric(6),
            "Purpose": "Registration",
            "IsVerified": faker.Random.Bool(),
            "Attempts": faker.Random.Int(1, 10000),
            "ExpiresAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "VerifiedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
        }

        search_params = {
                        "Phone": faker.Phone.PhoneNumber("##########"),
            "Otp": faker.Random.AlphaNumeric(6),
            "Purpose": "Registration",
            "IsVerified": faker.Random.Bool(),
            "Attempts": faker.Random.Int(1, 10000),
            "ExpiresAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "VerifiedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
        }

        new_user = client.otp_verifications.create_otp_verifications(otp_verifications_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        otp_verifications_id = new_user['Data']['id']
        user = client.otp_verifications.get_otp_verifications_by_id(otp_verifications_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.otp_verifications.search_otp_verifications(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.otp_verifications.update_otp_verifications(otp_verifications_id, otp_verifications_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.otp_verifications.delete_otp_verifications(otp_verifications_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

