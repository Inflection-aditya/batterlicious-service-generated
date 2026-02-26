import express from 'express';
import { ResponseHandler } from '../../common/handlers/response.handler';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import { uuid } from '../../domain.types/miscellaneous/system.types';
import { OtpVerificationValidator } from './otp.verification.validator';
import { OtpVerificationService } from '../../database/typeorm/services/otp.verification.service'
import { 
    OtpVerificationCreateModel, 
    OtpVerificationSearchFilters, 
    OtpVerificationUpdateModel 
} from '../../domain.types/otp.verification.types';

///////////////////////////////////////////////////////////////////////////////////////

export class OtpVerificationController {

    //#region member variables and constructors

    _service: OtpVerificationService = new OtpVerificationService();

    _validator: OtpVerificationValidator = new OtpVerificationValidator();

    //#endregion

    create = async (request: express.Request, response: express.Response) => {
        try {
            var model: OtpVerificationCreateModel = await this._validator.validateCreateRequest(request);
            const record = await this._service.create(model);
            if (record === null) {
                ErrorHandler.throwInternalServerError('Unable to add otp verification!');
            }
            const message = 'Otp verification added successfully!';
            return ResponseHandler.success(request, response, message, 201, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    getById = async (request: express.Request, response: express.Response) => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const record = await this._service.getById(id);
            const message = 'Otp verification retrieved successfully!';
            return ResponseHandler.success(request, response, message, 200, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    search = async (request: express.Request, response: express.Response) => {
        try {
            var filters: OtpVerificationSearchFilters = await this._validator.validateSearchRequest(request);
            const searchResults = await this._service.search(filters);
            const message = 'Otp verification records retrieved successfully!';
            ResponseHandler.success(request, response, message, 200,  { OtpVerificationRecords: searchResults});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    update = async (request: express.Request, response: express.Response) => {
        try {
            const id = await this._validator.requestParamAsUUID(request, 'id');
            var model: OtpVerificationUpdateModel = await this._validator.validateUpdateRequest(request);
            const updatedRecord = await this._service.update(id, model);
            const message = 'Otp verification updated successfully!';
            ResponseHandler.success(request, response, message, 200, updatedRecord);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    delete = async (request: express.Request, response: express.Response): Promise < void > => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const result = await this._service.delete(id);
            const message = 'Otp verification deleted successfully!';
            ResponseHandler.success(request, response, message, 200, {deleted: result});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

}
