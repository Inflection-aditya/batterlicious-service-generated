import express from 'express';
import { ResponseHandler } from '../../common/handlers/response.handler';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import { uuid } from '../../domain.types/miscellaneous/system.types';
import { OrderDeliverySlotsValidator } from './order.delivery.slots.validator';
import { OrderDeliverySlotsService } from '../../database/typeorm/services/order.delivery.slots.service'
import { 
    OrderDeliverySlotsCreateModel, 
    OrderDeliverySlotsSearchFilters, 
    OrderDeliverySlotsUpdateModel 
} from '../../domain.types/order.delivery.slots.types';

///////////////////////////////////////////////////////////////////////////////////////

export class OrderDeliverySlotsController {

    //#region member variables and constructors

    _service: OrderDeliverySlotsService = new OrderDeliverySlotsService();

    _validator: OrderDeliverySlotsValidator = new OrderDeliverySlotsValidator();

    //#endregion

    create = async (request: express.Request, response: express.Response) => {
        try {
            var model: OrderDeliverySlotsCreateModel = await this._validator.validateCreateRequest(request);
            const record = await this._service.create(model);
            if (record === null) {
                ErrorHandler.throwInternalServerError('Unable to add order delivery slots!');
            }
            const message = 'Order delivery slots added successfully!';
            return ResponseHandler.success(request, response, message, 201, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    getById = async (request: express.Request, response: express.Response) => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const record = await this._service.getById(id);
            const message = 'Order delivery slots retrieved successfully!';
            return ResponseHandler.success(request, response, message, 200, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    search = async (request: express.Request, response: express.Response) => {
        try {
            var filters: OrderDeliverySlotsSearchFilters = await this._validator.validateSearchRequest(request);
            const searchResults = await this._service.search(filters);
            const message = 'Order delivery slots records retrieved successfully!';
            ResponseHandler.success(request, response, message, 200,  { OrderDeliverySlotsRecords: searchResults});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    update = async (request: express.Request, response: express.Response) => {
        try {
            const id = await this._validator.requestParamAsUUID(request, 'id');
            var model: OrderDeliverySlotsUpdateModel = await this._validator.validateUpdateRequest(request);
            const updatedRecord = await this._service.update(id, model);
            const message = 'Order delivery slots updated successfully!';
            ResponseHandler.success(request, response, message, 200, updatedRecord);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    delete = async (request: express.Request, response: express.Response): Promise < void > => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const result = await this._service.delete(id);
            const message = 'Order delivery slots deleted successfully!';
            ResponseHandler.success(request, response, message, 200, {deleted: result});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

}
