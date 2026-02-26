
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.delivery_slots.delivery_slots_model import DeliverySlotsCreateModel, DeliverySlotsSearchParams, DeliverySlotsUpdateModel

class DeliverySlots:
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

    def create_delivery_slots(self, data: Dict):
        validated_data = self.validate_dataclass(data, DeliverySlotsCreateModel)
        endpoint = "delivery_slots"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_delivery_slots_by_id(self, delivery_slots_id: str):
        if not isinstance(delivery_slots_id, str):
            raise TypeError(f"Expected 'delivery_slots_id' to be a string, got {type(delivery_slots_id).__name__}.")
        endpoint = f'delivery_slots/{delivery_slots_id}'
        return self.client.make_request('GET', endpoint)

    def search_delivery_slots(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, DeliverySlotsSearchParams)
        endpoint = 'delivery_slots/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_delivery_slots(self, delivery_slots_id: str, data: Dict):
        if not isinstance(delivery_slots_id, str):
            raise TypeError(f"Expected 'delivery_slots_id' to be a string, got {type(delivery_slots_id).__name__}.")
        validated_data = self.validate_dataclass(data, DeliverySlotsUpdateModel)
        endpoint = f'delivery_slots/{delivery_slots_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_delivery_slots(self, delivery_slots_id: str):
        if not isinstance(delivery_slots_id, str):
            raise TypeError(f"Expected 'delivery_slots_id' to be a string, got {type(delivery_slots_id).__name__}.")
        endpoint = f'delivery_slots/{delivery_slots_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_delivery_slots_operations(client):
        faker = Faker()

        delivery_slots_create_data = {
                        "SlotDate": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "StartTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "EndTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "MaxOrders": faker.Random.Int(1, 10000),
            "CurrentOrders": faker.Random.Int(1, 10000),
            "IsAvailable": faker.Random.Bool(),
            "SlotName": faker.Person.FullName(),
        }

        delivery_slots_update_data = {
                        "SlotDate": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "StartTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "EndTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "MaxOrders": faker.Random.Int(1, 10000),
            "CurrentOrders": faker.Random.Int(1, 10000),
            "IsAvailable": faker.Random.Bool(),
            "SlotName": faker.Person.FullName(),
        }

        search_params = {
                        "SlotDate": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "StartTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "EndTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
            "MaxOrders": faker.Random.Int(1, 10000),
            "CurrentOrders": faker.Random.Int(1, 10000),
            "IsAvailable": faker.Random.Bool(),
            "SlotName": faker.Person.FullName(),
        }

        new_user = client.delivery_slots.create_delivery_slots(delivery_slots_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        delivery_slots_id = new_user['Data']['id']
        user = client.delivery_slots.get_delivery_slots_by_id(delivery_slots_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.delivery_slots.search_delivery_slots(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.delivery_slots.update_delivery_slots(delivery_slots_id, delivery_slots_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.delivery_slots.delete_delivery_slots(delivery_slots_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

