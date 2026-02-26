
import { WalletTransactionsCreateModel, WalletTransactionsUpdateModel, WalletTransactionsSearchParams, ApiResponse } from './wallet.transactions.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class WalletTransactions {
    constructor(private apiClient: APIClient) {}

    private validateDataclass<T extends object>(data: Record<string, any>, DataClass: new () => T): T 
    {
        const instance = plainToInstance(DataClass, data as Partial<T>); 
        const errors = validateSync(instance);
        if (errors.length > 0) {
            throw new Error(`Validation failed: ${JSON.stringify(errors)}`);
        }
        return instance;
    }

    public async create(data: Record<string, any>): Promise<ApiResponse<WalletTransactionsCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, WalletTransactionsCreateModel);
        return this.apiClient.makeRequest<ApiResponse<WalletTransactionsCreateModel>>('POST', 'wallet_transactions', validatedData);
    }

    public async getById(wallet_transactions_Id: string): Promise<ApiResponse<WalletTransactionsCreateModel>> 
    {
        if (typeof wallet_transactions_Id !== 'string') {
            throw new TypeError(`Expected 'wallet_transactions_Id' to be a string, got ${typeof wallet_transactions_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<WalletTransactionsCreateModel>>('GET', `wallet_transactions/${ wallet_transactions_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<WalletTransactionsCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, WalletTransactionsSearchParams);
        return this.apiClient.makeRequest<ApiResponse<WalletTransactionsCreateModel[]>>('GET', `wallet_transactions/search`, validatedData);
    }

    public async update(wallet_transactions_Id: string, data: Record<string, any>): Promise<ApiResponse<WalletTransactionsCreateModel>> 
    {
        if (typeof wallet_transactions_Id !== 'string') {
            throw new TypeError(`Expected 'wallet_transactions_Id' to be a string, got ${typeof wallet_transactions_Id}.`);
        }
        const validatedData = this.validateDataclass(data, WalletTransactionsUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<WalletTransactionsCreateModel>>('PUT', `wallet_transactions/${ wallet_transactions_Id }`, validatedData);
    }

    public async delete(wallet_transactions_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof wallet_transactions_Id !== 'string') {
            throw new TypeError(`Expected 'wallet_transactions_Id' to be a string, got ${typeof wallet_transactions_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `wallet_transactions/${ wallet_transactions_Id }`);
    }

    public async walletTransactionsOperations(): Promise<void> 
    {
        try {
            const walletTransactionsCreateData = {
            "TransactionType": "credit",
            "Amount": faker.number.float({ min: 1, max: 100 }),
            "Description": faker.lorem.words(3),
            "ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
            "PaymentMethod": "card",
            "TransactionStatus": "paid",

            };

            const walletTransactionsCreate = await this.create(walletTransactionsCreateData);
            console.log('Create:', JSON.stringify(walletTransactionsCreate.Data, null, 2));

            const wallet_transactions_Id = walletTransactionsCreate.Data?.id; 
            if (!wallet_transactions_Id) throw new Error('WalletTransactions ID not returned.');

            const walletTransactionsGetById = await this.getById(wallet_transactions_Id);
            console.log('GetById:', JSON.stringify(walletTransactionsGetById.Data, null, 2));

            const walletTransactionsSearchData = {
            "TransactionType": "credit",
            "Amount": faker.number.float({ min: 1, max: 100 }),
            "Description": faker.lorem.words(3),
            "ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
            "PaymentMethod": "card",
            "TransactionStatus": "paid",

            };
            console.log('Search Params:', walletTransactionsSearchData);

            const walletTransactionsSearch = await this.search(walletTransactionsSearchData);
            console.log('Search:', JSON.stringify(walletTransactionsSearch.Data, null, 2));

            const walletTransactionsUpdateData = {
            "TransactionType": "credit",
            "Amount": faker.number.float({ min: 1, max: 100 }),
            "Description": faker.lorem.words(3),
            "ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
            "PaymentMethod": "card",
            "TransactionStatus": "paid",

            };

            const walletTransactionsUpdate = await this.update(wallet_transactions_Id, walletTransactionsUpdateData);
            console.log('Update:', JSON.stringify(walletTransactionsUpdate.Data, null, 2));

            const walletTransactionsDelete = await this.delete(wallet_transactions_Id);
            console.log('Delete:', JSON.stringify(walletTransactionsDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during wallet_transactions operations:', error);
        }
    }
}
