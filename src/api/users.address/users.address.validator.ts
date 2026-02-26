import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    UsersAddressCreateModel, 
    UsersAddressUpdateModel, 
    UsersAddressSearchFilters 
} from '../../domain.types/users.address.types';
import { AddressType } from '../../domain.types/enums/address.type.enum';


///////////////////////////////////////////////////////////////////////////////////////////////

export class UsersAddressValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<UsersAddressCreateModel> => {
        try {
            const users_addresses = joi.object({
                                UserId: joi.string().uuid().required(),
                AddressType: joi.string().valid(...Object.values(AddressType)).required(),
                AddressLine1: joi.any().required(),
                City: joi.string().max(64).min(0).required(),
                PostalCode: joi.string().max(64).min(0).required(),
                IsDefault: joi.boolean().required(),
                AddressLine2: joi.any().required(),
                State: joi.string().max(64).min(0).required()
            });
            await users_addresses.validateAsync(request.body);
            const model: UsersAddressCreateModel = {
                            UserId: request.body.UserId ? request.body.UserId : null,
            AddressType: request.body.AddressType ? request.body.AddressType : null,
            AddressLine1: request.body.AddressLine1 ? request.body.AddressLine1 : null,
            City: request.body.City ? request.body.City : null,
            PostalCode: request.body.PostalCode ? request.body.PostalCode : null,
            IsDefault: request.body.IsDefault ? request.body.IsDefault : false,
            AddressLine2: request.body.AddressLine2 ? request.body.AddressLine2 : null,
            State: request.body.State ? request.body.State : null,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<UsersAddressUpdateModel> => {
        try {
            const users_addresses = joi.object({
                                UserId: joi.string().uuid().optional(),
                AddressType: joi.string().valid(...Object.values(AddressType)).optional(),
                AddressLine1: joi.any().optional(),
                City: joi.string().max(64).min(0).optional(),
                PostalCode: joi.string().max(64).min(0).optional(),
                IsDefault: joi.boolean().optional(),
                AddressLine2: joi.any().optional(),
                State: joi.string().max(64).min(0).optional()
            });
            await users_addresses.validateAsync(request.body);
            
            const model: UsersAddressUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'UserId')) {
                model.UserId = request.body.UserId;
            }
            if (TypeUtils.hasProperty(request.body, 'AddressType')) {
                model.AddressType = request.body.AddressType;
            }
            if (TypeUtils.hasProperty(request.body, 'AddressLine1')) {
                model.AddressLine1 = request.body.AddressLine1;
            }
            if (TypeUtils.hasProperty(request.body, 'City')) {
                model.City = request.body.City;
            }
            if (TypeUtils.hasProperty(request.body, 'PostalCode')) {
                model.PostalCode = request.body.PostalCode;
            }
            if (TypeUtils.hasProperty(request.body, 'IsDefault')) {
                model.IsDefault = request.body.IsDefault;
            }
            if (TypeUtils.hasProperty(request.body, 'AddressLine2')) {
                model.AddressLine2 = request.body.AddressLine2;
            }
            if (TypeUtils.hasProperty(request.body, 'State')) {
                model.State = request.body.State;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<UsersAddressSearchFilters> => {
        try {
            const users_addresses = joi.object({
                                userId: joi.string().uuid().optional(),
                addressType: joi.string().valid(...Object.values(AddressType)).optional(),
                addressLine1: joi.any().optional(),
                city: joi.string().max(64).min(0).optional(),
                postalCode: joi.string().max(64).min(0).optional(),
                isDefault: joi.boolean().optional(),
                addressLine2: joi.any().optional(),
                state: joi.string().max(64).min(0).optional()
            });
            await users_addresses.validateAsync(request.query);
            const filters = this.getSearchFilters(request.query);
            const baseFilters = await this.getBaseSearchFilters(request);
            return {
                ...baseFilters,
                ...filters
            };
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    private getSearchFilters = (query): UsersAddressSearchFilters => {

        var filters = {};

        
        var userId = query.userId ? query.userId : null;
        if (userId != null) {
             filters['UserId'] = userId;
        }
        var addressType = query.addressType ? query.addressType : null;
        if (addressType != null) {
             filters['AddressType'] = addressType;
        }
        var addressLine1 = query.addressLine1 ? query.addressLine1 : null;
        if (addressLine1 != null) {
             filters['AddressLine1'] = addressLine1;
        }
        var city = query.city ? query.city : null;
        if (city != null) {
             filters['City'] = city;
        }
        var postalCode = query.postalCode ? query.postalCode : null;
        if (postalCode != null) {
             filters['PostalCode'] = postalCode;
        }
        var isDefault = query.isDefault ? query.isDefault : null;
        if (isDefault != null) {
             filters['IsDefault'] = isDefault;
        }
        var addressLine2 = query.addressLine2 ? query.addressLine2 : null;
        if (addressLine2 != null) {
             filters['AddressLine2'] = addressLine2;
        }
        var state = query.state ? query.state : null;
        if (state != null) {
             filters['State'] = state;
        }

        return filters;
    };

}
