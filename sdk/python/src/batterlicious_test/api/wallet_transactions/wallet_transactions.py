
import json
from dataclasses import asdict
from typing import Dict
from faker import Faker
from batterlicious_test.api.wallet_transactions.wallet_transactions_model import WalletTransactionsCreateModel, WalletTransactionsSearchParams, WalletTransactionsUpdateModel

class WalletTransactions:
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

    def create_wallet_transactions(self, data: Dict):
        validated_data = self.validate_dataclass(data, WalletTransactionsCreateModel)
        endpoint = "wallet_transactions"
        return self.client.make_request('POST', endpoint, data=asdict(validated_data))

    def get_wallet_transactions_by_id(self, wallet_transactions_id: str):
        if not isinstance(wallet_transactions_id, str):
            raise TypeError(f"Expected 'wallet_transactions_id' to be a string, got {type(wallet_transactions_id).__name__}.")
        endpoint = f'wallet_transactions/{wallet_transactions_id}'
        return self.client.make_request('GET', endpoint)

    def search_wallet_transactions(self, query_params: Dict):
        validated_data = self.validate_dataclass(query_params, WalletTransactionsSearchParams)
        endpoint = 'wallet_transactions/search'
        return self.client.make_request('GET', endpoint, data=asdict(validated_data))

    def update_wallet_transactions(self, wallet_transactions_id: str, data: Dict):
        if not isinstance(wallet_transactions_id, str):
            raise TypeError(f"Expected 'wallet_transactions_id' to be a string, got {type(wallet_transactions_id).__name__}.")
        validated_data = self.validate_dataclass(data, WalletTransactionsUpdateModel)
        endpoint = f'wallet_transactions/{wallet_transactions_id}'
        return self.client.make_request('PUT', endpoint, data=asdict(validated_data))

    def delete_wallet_transactions(self, wallet_transactions_id: str):
        if not isinstance(wallet_transactions_id, str):
            raise TypeError(f"Expected 'wallet_transactions_id' to be a string, got {type(wallet_transactions_id).__name__}.")
        endpoint = f'wallet_transactions/{wallet_transactions_id}'
        return self.client.make_request('DELETE', endpoint)

    @staticmethod
    async def execute_wallet_transactions_operations(client):
        faker = Faker()

        wallet_transactions_create_data = {
                        "TransactionType": "credit",
            "Amount": faker.Random.Float(1, 100),
            "Description": faker.Lorem.Words(2, 10),
            "ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
            "PaymentMethod": "wallet",
            "TransactionStatus": "pending",
        }

        wallet_transactions_update_data = {
                        "TransactionType": "credit",
            "Amount": faker.Random.Float(1, 100),
            "Description": faker.Lorem.Words(2, 10),
            "ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
            "PaymentMethod": "wallet",
            "TransactionStatus": "pending",
        }

        search_params = {
                        "TransactionType": "credit",
            "Amount": faker.Random.Float(1, 100),
            "Description": faker.Lorem.Words(2, 10),
            "ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
            "PaymentMethod": "wallet",
            "TransactionStatus": "pending",
        }

        new_user = client.wallet_transactions.create_wallet_transactions(wallet_transactions_create_data)
        print('Create:', json.dumps(new_user, indent=2))
        print("\n")

        wallet_transactions_id = new_user['Data']['id']
        user = client.wallet_transactions.get_wallet_transactions_by_id(wallet_transactions_id)
        print('GetById:', json.dumps(user, indent=2))
        print("\n")

        search_results = client.wallet_transactions.search_wallet_transactions(search_params)
        print('Search:', json.dumps(search_results, indent=2))
        print("\n")

        updated_user = client.wallet_transactions.update_wallet_transactions(wallet_transactions_id, wallet_transactions_update_data)
        print('Update:', json.dumps(updated_user, indent=2))
        print("\n")

        deleted_user = client.wallet_transactions.delete_wallet_transactions(wallet_transactions_id)
        print('Delete:', json.dumps(deleted_user, indent=2))
        print("\n")

