import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    UserNotificationCreateModel,
    UserNotificationResponseDto,
    UserNotificationSearchFilters,
    UserNotificationSearchResults,
    UserNotificationUpdateModel } from '../../../domain.types/user.notification.types';
import { UserNotificationMapper } from '../../mappers/user.notification.mapper';

import { UserNotification } from '../models/user.notification.entity';

///////////////////////////////////////////////////////////////////////

export class UserNotificationService extends BaseService {

    //#region Repositories

    
    _userNotificationRepository: Repository<UserNotification> = Source.getRepository(UserNotification);

    //#endregion

    public create = async (createModel: UserNotificationCreateModel)
        : Promise<UserNotificationResponseDto> => {

        

        const userNotification = this._userNotificationRepository.create({
            
            UserId : createModel.UserId,
NotificationType : createModel.NotificationType,
Title : createModel.Title,
Message : createModel.Message,
IsRead : createModel.IsRead,
IsPushSent : createModel.IsPushSent,

        });
        var record = await this._userNotificationRepository.save(userNotification);
        const result = UserNotificationMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<UserNotificationResponseDto> => {
        try {
            var userNotification = await this._userNotificationRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    
                }
            });
            return UserNotificationMapper.toResponseDto(userNotification);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: UserNotificationSearchFilters)
        : Promise<UserNotificationSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._userNotificationRepository.findAndCount(search);
            const searchResults: UserNotificationSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => UserNotificationMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: UserNotificationUpdateModel)
        : Promise<UserNotificationResponseDto> => {
        try {
            const userNotification = await this._userNotificationRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!userNotification) {
                ErrorHandler.throwNotFoundError('User notification not found!');
            }
            
                if (model.UserId !== undefined && model.UserId != null) {
                    userNotification.UserId = model.UserId;
                }
                
                if (model.NotificationType !== undefined && model.NotificationType != null) {
                    userNotification.NotificationType = model.NotificationType;
                }
                
                if (model.Title !== undefined && model.Title != null) {
                    userNotification.Title = model.Title;
                }
                
                if (model.Message !== undefined && model.Message != null) {
                    userNotification.Message = model.Message;
                }
                
                if (model.IsRead !== undefined && model.IsRead != null) {
                    userNotification.IsRead = model.IsRead;
                }
                
                if (model.IsPushSent !== undefined && model.IsPushSent != null) {
                    userNotification.IsPushSent = model.IsPushSent;
                }
                
            
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     userNotification.Client = client;
            // }
            var record = await this._userNotificationRepository.save(userNotification);
            const result = UserNotificationMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._userNotificationRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._userNotificationRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: UserNotificationSearchFilters) => {

        var search : FindManyOptions<UserNotification> = {
            relations : {
                // Client: true
                
            },
            where : {
            },
            select : {
                id      : true,
                UserId: true,
NotificationType: true,
Title: true,
Message: true,
IsRead: true,
IsPushSent: true,

                
                // Client       : {
                //     id  : true,
                //     Name: true,
                //     Code: true,
                // },
                CreatedAt  : true,
                UpdatedAt  : true,
            }
        };
        
                        if (filters.UserId) {
                            search.where['UserId'] = Like(`%${filters.UserId}%`);
                        }
                        
                        if (filters.NotificationType) {
                            search.where['NotificationType'] = Like(`%${filters.NotificationType}%`);
                        }
                        
                        if (filters.Title) {
                            search.where['Title'] = Like(`%${filters.Title}%`);
                        }
                        
                        if (filters.Message) {
                            search.where['Message'] = Like(`%${filters.Message}%`);
                        }
                        
                        if (filters.IsRead) {
                            search.where['IsRead'] = Like(`%${filters.IsRead}%`);
                        }
                        
                        if (filters.IsPushSent) {
                            search.where['IsPushSent'] = Like(`%${filters.IsPushSent}%`);
                        }
                        

        return search;
    };

    //#endregion

}
