import express from 'express';
import { ResponseHandler } from '../../common/handlers/response.handler';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import { uuid } from '../../domain.types/miscellaneous/system.types';
import { OrderItemsValidator } from './order.items.validator';
import { OrderItemsService } from '../../database/typeorm/services/order.items.service'
import { 
    OrderItemsCreateModel, 
    OrderItemsSearchFilters, 
    OrderItemsUpdateModel 
} from '../../domain.types/order.items.types';

///////////////////////////////////////////////////////////////////////////////////////

export class OrderItemsController {

    //#region member variables and constructors

    _service: OrderItemsService = new OrderItemsService();

    _validator: OrderItemsValidator = new OrderItemsValidator();

    //#endregion

    create = async (request: express.Request, response: express.Response) => {
        try {
            var model: OrderItemsCreateModel = await this._validator.validateCreateRequest(request);
            const record = await this._service.create(model);
            if (record === null) {
                ErrorHandler.throwInternalServerError('Unable to add order items!');
            }
            const message = 'Order items added successfully!';
            return ResponseHandler.success(request, response, message, 201, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    getById = async (request: express.Request, response: express.Response) => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const record = await this._service.getById(id);
            const message = 'Order items retrieved successfully!';
            return ResponseHandler.success(request, response, message, 200, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    search = async (request: express.Request, response: express.Response) => {
        try {
            var filters: OrderItemsSearchFilters = await this._validator.validateSearchRequest(request);
            const searchResults = await this._service.search(filters);
            const message = 'Order items records retrieved successfully!';
            ResponseHandler.success(request, response, message, 200,  { OrderItemsRecords: searchResults});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    update = async (request: express.Request, response: express.Response) => {
        try {
            const id = await this._validator.requestParamAsUUID(request, 'id');
            var model: OrderItemsUpdateModel = await this._validator.validateUpdateRequest(request);
            const updatedRecord = await this._service.update(id, model);
            const message = 'Order items updated successfully!';
            ResponseHandler.success(request, response, message, 200, updatedRecord);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    delete = async (request: express.Request, response: express.Response): Promise < void > => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const result = await this._service.delete(id);
            const message = 'Order items deleted successfully!';
            ResponseHandler.success(request, response, message, 200, {deleted: result});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

}
