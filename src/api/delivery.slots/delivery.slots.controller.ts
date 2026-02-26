import express from 'express';
import { ResponseHandler } from '../../common/handlers/response.handler';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import { uuid } from '../../domain.types/miscellaneous/system.types';
import { DeliverySlotsValidator } from './delivery.slots.validator';
import { DeliverySlotsService } from '../../database/typeorm/services/delivery.slots.service'
import { 
    DeliverySlotsCreateModel, 
    DeliverySlotsSearchFilters, 
    DeliverySlotsUpdateModel 
} from '../../domain.types/delivery.slots.types';

///////////////////////////////////////////////////////////////////////////////////////

export class DeliverySlotsController {

    //#region member variables and constructors

    _service: DeliverySlotsService = new DeliverySlotsService();

    _validator: DeliverySlotsValidator = new DeliverySlotsValidator();

    //#endregion

    create = async (request: express.Request, response: express.Response) => {
        try {
            var model: DeliverySlotsCreateModel = await this._validator.validateCreateRequest(request);
            const record = await this._service.create(model);
            if (record === null) {
                ErrorHandler.throwInternalServerError('Unable to add delivery slots!');
            }
            const message = 'Delivery slots added successfully!';
            return ResponseHandler.success(request, response, message, 201, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    getById = async (request: express.Request, response: express.Response) => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const record = await this._service.getById(id);
            const message = 'Delivery slots retrieved successfully!';
            return ResponseHandler.success(request, response, message, 200, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    search = async (request: express.Request, response: express.Response) => {
        try {
            var filters: DeliverySlotsSearchFilters = await this._validator.validateSearchRequest(request);
            const searchResults = await this._service.search(filters);
            const message = 'Delivery slots records retrieved successfully!';
            ResponseHandler.success(request, response, message, 200,  { DeliverySlotsRecords: searchResults});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    update = async (request: express.Request, response: express.Response) => {
        try {
            const id = await this._validator.requestParamAsUUID(request, 'id');
            var model: DeliverySlotsUpdateModel = await this._validator.validateUpdateRequest(request);
            const updatedRecord = await this._service.update(id, model);
            const message = 'Delivery slots updated successfully!';
            ResponseHandler.success(request, response, message, 200, updatedRecord);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    delete = async (request: express.Request, response: express.Response): Promise < void > => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const result = await this._service.delete(id);
            const message = 'Delivery slots deleted successfully!';
            ResponseHandler.success(request, response, message, 200, {deleted: result});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

}
