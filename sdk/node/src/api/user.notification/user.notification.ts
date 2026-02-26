
import { UserNotificationCreateModel, UserNotificationUpdateModel, UserNotificationSearchParams, ApiResponse } from './user.notification.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class UserNotification {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<UserNotificationCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, UserNotificationCreateModel);
        return this.apiClient.makeRequest<ApiResponse<UserNotificationCreateModel>>('POST', 'user_notifications', validatedData);
    }

    public async getById(user_notifications_Id: string): Promise<ApiResponse<UserNotificationCreateModel>> 
    {
        if (typeof user_notifications_Id !== 'string') {
            throw new TypeError(`Expected 'user_notifications_Id' to be a string, got ${typeof user_notifications_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<UserNotificationCreateModel>>('GET', `user_notifications/${ user_notifications_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<UserNotificationCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, UserNotificationSearchParams);
        return this.apiClient.makeRequest<ApiResponse<UserNotificationCreateModel[]>>('GET', `user_notifications/search`, validatedData);
    }

    public async update(user_notifications_Id: string, data: Record<string, any>): Promise<ApiResponse<UserNotificationCreateModel>> 
    {
        if (typeof user_notifications_Id !== 'string') {
            throw new TypeError(`Expected 'user_notifications_Id' to be a string, got ${typeof user_notifications_Id}.`);
        }
        const validatedData = this.validateDataclass(data, UserNotificationUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<UserNotificationCreateModel>>('PUT', `user_notifications/${ user_notifications_Id }`, validatedData);
    }

    public async delete(user_notifications_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof user_notifications_Id !== 'string') {
            throw new TypeError(`Expected 'user_notifications_Id' to be a string, got ${typeof user_notifications_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `user_notifications/${ user_notifications_Id }`);
    }

    public async userNotificationOperations(): Promise<void> 
    {
        try {
            const userNotificationCreateData = {
            "UserId": "{{USER_ID}}",
            "NotificationType": "order_update",
            "Title": faker.lorem.sentence(3),
            "Message": faker.lorem.sentence(3),
            "IsRead": faker.datatype.boolean(),
            "IsPushSent": faker.datatype.boolean(),

            };

            const userNotificationCreate = await this.create(userNotificationCreateData);
            console.log('Create:', JSON.stringify(userNotificationCreate.Data, null, 2));

            const user_notifications_Id = userNotificationCreate.Data?.id; 
            if (!user_notifications_Id) throw new Error('UserNotification ID not returned.');

            const userNotificationGetById = await this.getById(user_notifications_Id);
            console.log('GetById:', JSON.stringify(userNotificationGetById.Data, null, 2));

            const userNotificationSearchData = {
            "UserId": "{{USER_ID}}",
            "NotificationType": "order_update",
            "Title": faker.lorem.sentence(3),
            "Message": faker.lorem.sentence(3),
            "IsRead": faker.datatype.boolean(),
            "IsPushSent": faker.datatype.boolean(),

            };
            console.log('Search Params:', userNotificationSearchData);

            const userNotificationSearch = await this.search(userNotificationSearchData);
            console.log('Search:', JSON.stringify(userNotificationSearch.Data, null, 2));

            const userNotificationUpdateData = {
            "UserId": "{{USER_ID}}",
            "NotificationType": "order_update",
            "Title": faker.lorem.sentence(3),
            "Message": faker.lorem.sentence(3),
            "IsRead": faker.datatype.boolean(),
            "IsPushSent": faker.datatype.boolean(),

            };

            const userNotificationUpdate = await this.update(user_notifications_Id, userNotificationUpdateData);
            console.log('Update:', JSON.stringify(userNotificationUpdate.Data, null, 2));

            const userNotificationDelete = await this.delete(user_notifications_Id);
            console.log('Delete:', JSON.stringify(userNotificationDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during user_notifications operations:', error);
        }
    }
}
