import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    UserNotificationCreateModel, 
    UserNotificationUpdateModel, 
    UserNotificationSearchFilters 
} from '../../domain.types/user.notification.types';
import { NotificationType } from '../../domain.types/enums/notification.type.enum';


///////////////////////////////////////////////////////////////////////////////////////////////

export class UserNotificationValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<UserNotificationCreateModel> => {
        try {
            const user_notifications = joi.object({
                                UserId: joi.string().uuid().required(),
                NotificationType: joi.string().valid(...Object.values(NotificationType)).required(),
                Title: joi.string().max(64).min(0).required(),
                Message: joi.string().max(64).min(0).required(),
                IsRead: joi.boolean().required(),
                IsPushSent: joi.boolean().required()
            });
            await user_notifications.validateAsync(request.body);
            const model: UserNotificationCreateModel = {
                            UserId: request.body.UserId ? request.body.UserId : null,
            NotificationType: request.body.NotificationType ? request.body.NotificationType : null,
            Title: request.body.Title ? request.body.Title : null,
            Message: request.body.Message ? request.body.Message : null,
            IsRead: request.body.IsRead ? request.body.IsRead : false,
            IsPushSent: request.body.IsPushSent ? request.body.IsPushSent : false,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<UserNotificationUpdateModel> => {
        try {
            const user_notifications = joi.object({
                                UserId: joi.string().uuid().optional(),
                NotificationType: joi.string().valid(...Object.values(NotificationType)).optional(),
                Title: joi.string().max(64).min(0).optional(),
                Message: joi.string().max(64).min(0).optional(),
                IsRead: joi.boolean().optional(),
                IsPushSent: joi.boolean().optional()
            });
            await user_notifications.validateAsync(request.body);
            
            const model: UserNotificationUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'UserId')) {
                model.UserId = request.body.UserId;
            }
            if (TypeUtils.hasProperty(request.body, 'NotificationType')) {
                model.NotificationType = request.body.NotificationType;
            }
            if (TypeUtils.hasProperty(request.body, 'Title')) {
                model.Title = request.body.Title;
            }
            if (TypeUtils.hasProperty(request.body, 'Message')) {
                model.Message = request.body.Message;
            }
            if (TypeUtils.hasProperty(request.body, 'IsRead')) {
                model.IsRead = request.body.IsRead;
            }
            if (TypeUtils.hasProperty(request.body, 'IsPushSent')) {
                model.IsPushSent = request.body.IsPushSent;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<UserNotificationSearchFilters> => {
        try {
            const user_notifications = joi.object({
                                userId: joi.string().uuid().optional(),
                notificationType: joi.string().valid(...Object.values(NotificationType)).optional(),
                title: joi.string().max(64).min(0).optional(),
                message: joi.string().max(64).min(0).optional(),
                isRead: joi.boolean().optional(),
                isPushSent: joi.boolean().optional()
            });
            await user_notifications.validateAsync(request.query);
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

    private getSearchFilters = (query): UserNotificationSearchFilters => {

        var filters = {};

        
        var userId = query.userId ? query.userId : null;
        if (userId != null) {
             filters['UserId'] = userId;
        }
        var notificationType = query.notificationType ? query.notificationType : null;
        if (notificationType != null) {
             filters['NotificationType'] = notificationType;
        }
        var title = query.title ? query.title : null;
        if (title != null) {
             filters['Title'] = title;
        }
        var message = query.message ? query.message : null;
        if (message != null) {
             filters['Message'] = message;
        }
        var isRead = query.isRead ? query.isRead : null;
        if (isRead != null) {
             filters['IsRead'] = isRead;
        }
        var isPushSent = query.isPushSent ? query.isPushSent : null;
        if (isPushSent != null) {
             filters['IsPushSent'] = isPushSent;
        }

        return filters;
    };

}
