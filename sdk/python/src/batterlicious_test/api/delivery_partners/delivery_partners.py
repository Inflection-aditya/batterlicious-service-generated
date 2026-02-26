
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.delivery_partners.delivery_partners_model import DeliveryPartnerCreateModel, DeliveryPartnerSearchParams, DeliveryPartnerUpdateModel

class DeliveryPartner:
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

    def create_delivery_partners(self, data: Dict):
        validated_data = self.validate_dataclass(data, DeliveryPartnerCreateModel)
        endpoint = "delivery_partners"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_delivery_partners_by_id(self, delivery_partners_id: str):
        if not isinstance(delivery_partners_id, str):
            raise TypeError(f"Expected 'delivery_partners_id' to be a string, got {type(delivery_partners_id).__name__}.")
        endpoint = f'delivery_partners/{delivery_partners_id}'
        return self.client.make_request('GET', endpoint)

    def search_delivery_partners(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, DeliveryPartnerSearchParams)
        endpoint = 'delivery_partners/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_delivery_partners(self, delivery_partners_id: str, data: Dict):
        if not isinstance(delivery_partners_id, str):
            raise TypeError(f"Expected 'delivery_partners_id' to be a string, got {type(delivery_partners_id).__name__}.")
        validated_data = self.validate_dataclass(data, DeliveryPartnerUpdateModel)
        endpoint = f'delivery_partners/{delivery_partners_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_delivery_partners(self, delivery_partners_id: str):
        if not isinstance(delivery_partners_id, str):
            raise TypeError(f"Expected 'delivery_partners_id' to be a string, got {type(delivery_partners_id).__name__}.")
        endpoint = f'delivery_partners/{delivery_partners_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_delivery_partners_operations(client):
        faker = Faker()

        delivery_partners_create_data = {
                        "PartnerName": faker.Person.FullName(),
            "PartnerType": faker.Lorem.Sentence(3),
            "Phone": faker.Phone.PhoneNumber("##########"),
            "Email": faker.Internet.Email(),
            "VehicleType": faker.Lorem.Sentence(3),
            "VehicleNo": faker.Lorem.Sentence(3),
            "LicenseNo": faker.Lorem.Sentence(3),
            "CoverageAreas": faker.Lorem.Sentence(3),
            "Rating": faker.Random.Int(1, 10000),
        }

        delivery_partners_update_data = {
                        "PartnerName": faker.Person.FullName(),
            "PartnerType": faker.Lorem.Sentence(3),
            "Phone": faker.Phone.PhoneNumber("##########"),
            "Email": faker.Internet.Email(),
            "VehicleType": faker.Lorem.Sentence(3),
            "VehicleNo": faker.Lorem.Sentence(3),
            "LicenseNo": faker.Lorem.Sentence(3),
            "CoverageAreas": faker.Lorem.Sentence(3),
            "Rating": faker.Random.Int(1, 10000),
        }

        search_params = {
                        "PartnerName": faker.Person.FullName(),
            "PartnerType": faker.Lorem.Sentence(3),
            "Phone": faker.Phone.PhoneNumber("##########"),
            "Email": faker.Internet.Email(),
            "VehicleType": faker.Lorem.Sentence(3),
            "VehicleNo": faker.Lorem.Sentence(3),
            "LicenseNo": faker.Lorem.Sentence(3),
            "CoverageAreas": faker.Lorem.Sentence(3),
            "Rating": faker.Random.Int(1, 10000),
        }

        new_user = client.delivery_partners.create_delivery_partners(delivery_partners_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        delivery_partners_id = new_user['Data']['id']
        user = client.delivery_partners.get_delivery_partners_by_id(delivery_partners_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.delivery_partners.search_delivery_partners(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.delivery_partners.update_delivery_partners(delivery_partners_id, delivery_partners_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.delivery_partners.delete_delivery_partners(delivery_partners_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

