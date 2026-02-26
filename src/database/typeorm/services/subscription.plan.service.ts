import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    SubscriptionPlanCreateModel,
    SubscriptionPlanResponseDto,
    SubscriptionPlanSearchFilters,
    SubscriptionPlanSearchResults,
    SubscriptionPlanUpdateModel } from '../../../domain.types/subscription.plan.types';
import { SubscriptionPlanMapper } from '../../mappers/subscription.plan.mapper';
import { UserSubscription } from '../models/user.subscription.entity';

import { SubscriptionPlan } from '../models/subscription.plan.entity';

///////////////////////////////////////////////////////////////////////

export class SubscriptionPlanService extends BaseService {

    //#region Repositories

    _userSubscriptionRepository: Repository<UserSubscription> = Source.getRepository(UserSubscription);


    _subscriptionPlanRepository: Repository<SubscriptionPlan> = Source.getRepository(SubscriptionPlan);

    //#endregion

    public create = async (createModel: SubscriptionPlanCreateModel)
        : Promise<SubscriptionPlanResponseDto> => {

        

        const subscriptionPlan = this._subscriptionPlanRepository.create({
            
            PlanName : createModel.PlanName,
Description : createModel.Description,
Duration : createModel.Duration,
PricePerDay : createModel.PricePerDay,
TotalPrice : createModel.TotalPrice,

        });
        var record = await this._subscriptionPlanRepository.save(subscriptionPlan);
        const result = SubscriptionPlanMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<SubscriptionPlanResponseDto> => {
        try {
            var subscriptionPlan = await this._subscriptionPlanRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    
                }
            });
            return SubscriptionPlanMapper.toResponseDto(subscriptionPlan);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: SubscriptionPlanSearchFilters)
        : Promise<SubscriptionPlanSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._subscriptionPlanRepository.findAndCount(search);
            const searchResults: SubscriptionPlanSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => SubscriptionPlanMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: SubscriptionPlanUpdateModel)
        : Promise<SubscriptionPlanResponseDto> => {
        try {
            const subscriptionPlan = await this._subscriptionPlanRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!subscriptionPlan) {
                ErrorHandler.throwNotFoundError('Subscription plan not found!');
            }
            
                if (model.PlanName !== undefined && model.PlanName != null) {
                    subscriptionPlan.PlanName = model.PlanName;
                }
                
                if (model.Description !== undefined && model.Description != null) {
                    subscriptionPlan.Description = model.Description;
                }
                
                if (model.Duration !== undefined && model.Duration != null) {
                    subscriptionPlan.Duration = model.Duration;
                }
                
                if (model.PricePerDay !== undefined && model.PricePerDay != null) {
                    subscriptionPlan.PricePerDay = model.PricePerDay;
                }
                
                if (model.TotalPrice !== undefined && model.TotalPrice != null) {
                    subscriptionPlan.TotalPrice = model.TotalPrice;
                }
                
            
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     subscriptionPlan.Client = client;
            // }
            var record = await this._subscriptionPlanRepository.save(subscriptionPlan);
            const result = SubscriptionPlanMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._subscriptionPlanRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._subscriptionPlanRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: SubscriptionPlanSearchFilters) => {

        var search : FindManyOptions<SubscriptionPlan> = {
            relations : {
                // Client: true
                
            },
            where : {
            },
            select : {
                id      : true,
                PlanName: true,
Description: true,
Duration: true,
PricePerDay: true,
TotalPrice: true,

                
                // Client       : {
                //     id  : true,
                //     Name: true,
                //     Code: true,
                // },
                CreatedAt  : true,
                UpdatedAt  : true,
            }
        };
        
                        if (filters.PlanName) {
                            search.where['PlanName'] = Like(`%${filters.PlanName}%`);
                        }
                        
                        if (filters.Description) {
                            search.where['Description'] = Like(`%${filters.Description}%`);
                        }
                        
                        if (filters.Duration) {
                            search.where['Duration'] = Like(`%${filters.Duration}%`);
                        }
                        
                        if (filters.PricePerDay) {
                            search.where['PricePerDay'] = Like(`%${filters.PricePerDay}%`);
                        }
                        
                        if (filters.TotalPrice) {
                            search.where['TotalPrice'] = Like(`%${filters.TotalPrice}%`);
                        }
                        

        return search;
    };

    //#endregion

}
