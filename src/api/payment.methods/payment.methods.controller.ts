import express from 'express';
import { ResponseHandler } from '../../common/handlers/response.handler';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import { uuid } from '../../domain.types/miscellaneous/system.types';
import { PaymentMethodsValidator } from './payment.methods.validator';
import { PaymentMethodsService } from '../../database/typeorm/services/payment.methods.service'
import { 
    PaymentMethodsCreateModel, 
    PaymentMethodsSearchFilters, 
    PaymentMethodsUpdateModel 
} from '../../domain.types/payment.methods.types';

///////////////////////////////////////////////////////////////////////////////////////

export class PaymentMethodsController {

    //#region member variables and constructors

    _service: PaymentMethodsService = new PaymentMethodsService();

    _validator: PaymentMethodsValidator = new PaymentMethodsValidator();

    //#endregion

    create = async (request: express.Request, response: express.Response) => {
        try {
            var model: PaymentMethodsCreateModel = await this._validator.validateCreateRequest(request);
            const record = await this._service.create(model);
            if (record === null) {
                ErrorHandler.throwInternalServerError('Unable to add payment methods!');
            }
            const message = 'Payment methods added successfully!';
            return ResponseHandler.success(request, response, message, 201, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    getById = async (request: express.Request, response: express.Response) => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const record = await this._service.getById(id);
            const message = 'Payment methods retrieved successfully!';
            return ResponseHandler.success(request, response, message, 200, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    search = async (request: express.Request, response: express.Response) => {
        try {
            var filters: PaymentMethodsSearchFilters = await this._validator.validateSearchRequest(request);
            const searchResults = await this._service.search(filters);
            const message = 'Payment methods records retrieved successfully!';
            ResponseHandler.success(request, response, message, 200,  { PaymentMethodsRecords: searchResults});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    update = async (request: express.Request, response: express.Response) => {
        try {
            const id = await this._validator.requestParamAsUUID(request, 'id');
            var model: PaymentMethodsUpdateModel = await this._validator.validateUpdateRequest(request);
            const updatedRecord = await this._service.update(id, model);
            const message = 'Payment methods updated successfully!';
            ResponseHandler.success(request, response, message, 200, updatedRecord);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    delete = async (request: express.Request, response: express.Response): Promise < void > => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const result = await this._service.delete(id);
            const message = 'Payment methods deleted successfully!';
            ResponseHandler.success(request, response, message, 200, {deleted: result});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

}
