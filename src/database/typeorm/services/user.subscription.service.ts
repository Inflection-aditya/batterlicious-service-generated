import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    UserSubscriptionCreateModel,
    UserSubscriptionResponseDto,
    UserSubscriptionSearchFilters,
    UserSubscriptionSearchResults,
    UserSubscriptionUpdateModel } from '../../../domain.types/user.subscription.types';
import { UserSubscriptionMapper } from '../../mappers/user.subscription.mapper';
import { UsersAddress } from '../models/users.address.entity';
import { SubscriptionPlan } from '../models/subscription.plan.entity';

import { UserSubscription } from '../models/user.subscription.entity';

///////////////////////////////////////////////////////////////////////

export class UserSubscriptionService extends BaseService {

    //#region Repositories

    _usersAddressRepository: Repository<UsersAddress> = Source.getRepository(UsersAddress);

_subscriptionPlanRepository: Repository<SubscriptionPlan> = Source.getRepository(SubscriptionPlan);


    _userSubscriptionRepository: Repository<UserSubscription> = Source.getRepository(UserSubscription);

    //#endregion

    public create = async (createModel: UserSubscriptionCreateModel)
        : Promise<UserSubscriptionResponseDto> => {

        const usersAddress = await this.getUsersAddress(createModel.UsersAddressId);
const subscriptionPlan = await this.getSubscriptionPlan(createModel.SubscriptionPlanId);


        const userSubscription = this._userSubscriptionRepository.create({
            UsersAddress : usersAddress,
SubscriptionPlan : subscriptionPlan,

            UserId : createModel.UserId,
DeliveryTime : createModel.DeliveryTime,
Status : createModel.Status,
StartDate : createModel.StartDate,
EndDate : createModel.EndDate,
SubscriptionName : createModel.SubscriptionName,
TotalAmount : createModel.TotalAmount,

        });
        var record = await this._userSubscriptionRepository.save(userSubscription);
        const result = UserSubscriptionMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<UserSubscriptionResponseDto> => {
        try {
            var userSubscription = await this._userSubscriptionRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    UsersAddress: true,
SubscriptionPlan: true,

                }
            });
            return UserSubscriptionMapper.toResponseDto(userSubscription);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: UserSubscriptionSearchFilters)
        : Promise<UserSubscriptionSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._userSubscriptionRepository.findAndCount(search);
            const searchResults: UserSubscriptionSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => UserSubscriptionMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: UserSubscriptionUpdateModel)
        : Promise<UserSubscriptionResponseDto> => {
        try {
            const userSubscription = await this._userSubscriptionRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!userSubscription) {
                ErrorHandler.throwNotFoundError('User subscription not found!');
            }
            
                if (model.UserId !== undefined && model.UserId != null) {
                    userSubscription.UserId = model.UserId;
                }
                
                if (model.DeliveryTime !== undefined && model.DeliveryTime != null) {
                    userSubscription.DeliveryTime = model.DeliveryTime;
                }
                
                if (model.Status !== undefined && model.Status != null) {
                    userSubscription.Status = model.Status;
                }
                
                if (model.StartDate !== undefined && model.StartDate != null) {
                    userSubscription.StartDate = model.StartDate;
                }
                
                if (model.EndDate !== undefined && model.EndDate != null) {
                    userSubscription.EndDate = model.EndDate;
                }
                
                if (model.SubscriptionName !== undefined && model.SubscriptionName != null) {
                    userSubscription.SubscriptionName = model.SubscriptionName;
                }
                
                if (model.TotalAmount !== undefined && model.TotalAmount != null) {
                    userSubscription.TotalAmount = model.TotalAmount;
                }
                
            
                if (model.UsersAddressId != null) {
                    const usersAddress = await this.getUsersAddress(model.UsersAddressId);
                    userSubscription.UsersAddress = usersAddress;
                }
                
                if (model.SubscriptionPlanId != null) {
                    const subscriptionPlan = await this.getSubscriptionPlan(model.SubscriptionPlanId);
                    userSubscription.SubscriptionPlan = subscriptionPlan;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     userSubscription.Client = client;
            // }
            var record = await this._userSubscriptionRepository.save(userSubscription);
            const result = UserSubscriptionMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._userSubscriptionRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._userSubscriptionRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: UserSubscriptionSearchFilters) => {

        var search : FindManyOptions<UserSubscription> = {
            relations : {
                // Client: true
                UsersAddress: true,
SubscriptionPlan: true,

            },
            where : {
            },
            select : {
                id      : true,
                UserId: true,
DeliveryTime: true,
Status: true,
StartDate: true,
EndDate: true,
SubscriptionName: true,
TotalAmount: true,

                UsersAddress: {
id: true,
UserId: true,
AddressType: true,
AddressLine1: true,
City: true,
PostalCode: true,
IsDefault: true,
AddressLine2: true,
State: true,
},
SubscriptionPlan: {
id: true,
PlanName: true,
Description: true,
Duration: true,
PricePerDay: true,
TotalPrice: true,
},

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
                        
                        if (filters.DeliveryTime) {
                            search.where['DeliveryTime'] = Like(`%${filters.DeliveryTime}%`);
                        }
                        
                        if (filters.Status) {
                            search.where['Status'] = Like(`%${filters.Status}%`);
                        }
                        
                        if (filters.StartDate) {
                            search.where['StartDate'] = Like(`%${filters.StartDate}%`);
                        }
                        
                        if (filters.EndDate) {
                            search.where['EndDate'] = Like(`%${filters.EndDate}%`);
                        }
                        
                        if (filters.SubscriptionName) {
                            search.where['SubscriptionName'] = Like(`%${filters.SubscriptionName}%`);
                        }
                        
                        if (filters.TotalAmount) {
                            search.where['TotalAmount'] = Like(`%${filters.TotalAmount}%`);
                        }
                        

        return search;
    };

    //#endregion

                private async getUsersAddress(usersAddressId: uuid) {
                    const usersAddress = await this._usersAddressRepository.findOne({
                        where: {
                            id: usersAddressId
                        }
                    });
                    if (!usersAddress) {
                        ErrorHandler.throwNotFoundError('UsersAddress cannot be found');
                    }
                    return usersAddress;
                }
                
                private async getSubscriptionPlan(subscriptionPlanId: uuid) {
                    const subscriptionPlan = await this._subscriptionPlanRepository.findOne({
                        where: {
                            id: subscriptionPlanId
                        }
                    });
                    if (!subscriptionPlan) {
                        ErrorHandler.throwNotFoundError('SubscriptionPlan cannot be found');
                    }
                    return subscriptionPlan;
                }
                
}
