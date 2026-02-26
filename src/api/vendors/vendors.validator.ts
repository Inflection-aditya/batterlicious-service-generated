import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    VendorsCreateModel, 
    VendorsUpdateModel, 
    VendorsSearchFilters 
} from '../../domain.types/vendors.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class VendorsValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<VendorsCreateModel> => {
        try {
            const vendors = joi.object({
                                BusinessName: joi.string().max(64).min(0).required(),
                BusinessType: joi.string().max(64).min(0).required(),
                Description: joi.string().max(64).min(0).required(),
                Logo: joi.string().max(64).min(0).required(),
                ContactPhone: joi.string().max(64).min(0).required(),
                ContactEmail: joi.string().max(64).min(0).required(),
                OpeningHours: joi.string().max(64).min(0).required(),
                Rating: joi.number().integer().required(),
                UsersAddressId: joi.string().uuid().required()
            });
            await vendors.validateAsync(request.body);
            const model: VendorsCreateModel = {
                            BusinessName: request.body.BusinessName ? request.body.BusinessName : null,
            BusinessType: request.body.BusinessType ? request.body.BusinessType : null,
            Description: request.body.Description ? request.body.Description : null,
            Logo: request.body.Logo ? request.body.Logo : null,
            ContactPhone: request.body.ContactPhone ? request.body.ContactPhone : null,
            ContactEmail: request.body.ContactEmail ? request.body.ContactEmail : null,
            OpeningHours: request.body.OpeningHours ? request.body.OpeningHours : null,
            Rating: request.body.Rating ? request.body.Rating : null,
            UsersAddressId: request.body.UsersAddressId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<VendorsUpdateModel> => {
        try {
            const vendors = joi.object({
                                BusinessName: joi.string().max(64).min(0).optional(),
                BusinessType: joi.string().max(64).min(0).optional(),
                Description: joi.string().max(64).min(0).optional(),
                Logo: joi.string().max(64).min(0).optional(),
                ContactPhone: joi.string().max(64).min(0).optional(),
                ContactEmail: joi.string().max(64).min(0).optional(),
                OpeningHours: joi.string().max(64).min(0).optional(),
                Rating: joi.number().integer().optional(),
                UsersAddressId: joi.string().uuid().optional()
            });
            await vendors.validateAsync(request.body);
            
            const model: VendorsUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'BusinessName')) {
                model.BusinessName = request.body.BusinessName;
            }
            if (TypeUtils.hasProperty(request.body, 'BusinessType')) {
                model.BusinessType = request.body.BusinessType;
            }
            if (TypeUtils.hasProperty(request.body, 'Description')) {
                model.Description = request.body.Description;
            }
            if (TypeUtils.hasProperty(request.body, 'Logo')) {
                model.Logo = request.body.Logo;
            }
            if (TypeUtils.hasProperty(request.body, 'ContactPhone')) {
                model.ContactPhone = request.body.ContactPhone;
            }
            if (TypeUtils.hasProperty(request.body, 'ContactEmail')) {
                model.ContactEmail = request.body.ContactEmail;
            }
            if (TypeUtils.hasProperty(request.body, 'OpeningHours')) {
                model.OpeningHours = request.body.OpeningHours;
            }
            if (TypeUtils.hasProperty(request.body, 'Rating')) {
                model.Rating = request.body.Rating;
            }
            if (TypeUtils.hasProperty(request.body, 'UsersAddressId')) {
                model.UsersAddressId = request.body.UsersAddressId;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<VendorsSearchFilters> => {
        try {
            const vendors = joi.object({
                                businessName: joi.string().max(64).min(0).optional(),
                businessType: joi.string().max(64).min(0).optional(),
                description: joi.string().max(64).min(0).optional(),
                logo: joi.string().max(64).min(0).optional(),
                contactPhone: joi.string().max(64).min(0).optional(),
                contactEmail: joi.string().max(64).min(0).optional(),
                openingHours: joi.string().max(64).min(0).optional(),
                rating: joi.number().integer().optional(),
                usersAddressId: joi.string().uuid().optional()
            });
            await vendors.validateAsync(request.query);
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

    private getSearchFilters = (query): VendorsSearchFilters => {

        var filters = {};

        
        var businessName = query.businessName ? query.businessName : null;
        if (businessName != null) {
             filters['BusinessName'] = businessName;
        }
        var businessType = query.businessType ? query.businessType : null;
        if (businessType != null) {
             filters['BusinessType'] = businessType;
        }
        var description = query.description ? query.description : null;
        if (description != null) {
             filters['Description'] = description;
        }
        var logo = query.logo ? query.logo : null;
        if (logo != null) {
             filters['Logo'] = logo;
        }
        var contactPhone = query.contactPhone ? query.contactPhone : null;
        if (contactPhone != null) {
             filters['ContactPhone'] = contactPhone;
        }
        var contactEmail = query.contactEmail ? query.contactEmail : null;
        if (contactEmail != null) {
             filters['ContactEmail'] = contactEmail;
        }
        var openingHours = query.openingHours ? query.openingHours : null;
        if (openingHours != null) {
             filters['OpeningHours'] = openingHours;
        }
        var rating = query.rating ? query.rating : null;
        if (rating != null) {
             filters['Rating'] = rating;
        }
        var usersAddressId = query.usersAddressId ? query.usersAddressId : null;
        if (usersAddressId != null) {
             filters['UsersAddressId'] = usersAddressId;
        }

        return filters;
    };

}
