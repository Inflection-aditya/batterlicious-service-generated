import express from 'express';
import { ResponseHandler } from '../../common/handlers/response.handler';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import { uuid } from '../../domain.types/miscellaneous/system.types';
import { WalletTransactionsValidator } from './wallet.transactions.validator';
import { WalletTransactionsService } from '../../database/typeorm/services/wallet.transactions.service'
import { 
    WalletTransactionsCreateModel, 
    WalletTransactionsSearchFilters, 
    WalletTransactionsUpdateModel 
} from '../../domain.types/wallet.transactions.types';

///////////////////////////////////////////////////////////////////////////////////////

export class WalletTransactionsController {

    //#region member variables and constructors

    _service: WalletTransactionsService = new WalletTransactionsService();

    _validator: WalletTransactionsValidator = new WalletTransactionsValidator();

    //#endregion

    create = async (request: express.Request, response: express.Response) => {
        try {
            var model: WalletTransactionsCreateModel = await this._validator.validateCreateRequest(request);
            const record = await this._service.create(model);
            if (record === null) {
                ErrorHandler.throwInternalServerError('Unable to add wallet transactions!');
            }
            const message = 'Wallet transactions added successfully!';
            return ResponseHandler.success(request, response, message, 201, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    getById = async (request: express.Request, response: express.Response) => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const record = await this._service.getById(id);
            const message = 'Wallet transactions retrieved successfully!';
            return ResponseHandler.success(request, response, message, 200, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    search = async (request: express.Request, response: express.Response) => {
        try {
            var filters: WalletTransactionsSearchFilters = await this._validator.validateSearchRequest(request);
            const searchResults = await this._service.search(filters);
            const message = 'Wallet transactions records retrieved successfully!';
            ResponseHandler.success(request, response, message, 200,  { WalletTransactionsRecords: searchResults});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    update = async (request: express.Request, response: express.Response) => {
        try {
            const id = await this._validator.requestParamAsUUID(request, 'id');
            var model: WalletTransactionsUpdateModel = await this._validator.validateUpdateRequest(request);
            const updatedRecord = await this._service.update(id, model);
            const message = 'Wallet transactions updated successfully!';
            ResponseHandler.success(request, response, message, 200, updatedRecord);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    delete = async (request: express.Request, response: express.Response): Promise < void > => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const result = await this._service.delete(id);
            const message = 'Wallet transactions deleted successfully!';
            ResponseHandler.success(request, response, message, 200, {deleted: result});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

}
