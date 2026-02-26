import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    UsersAddressCreateModel,
    UsersAddressResponseDto,
    UsersAddressSearchFilters,
    UsersAddressSearchResults,
    UsersAddressUpdateModel } from '../../../domain.types/users.address.types';
import { UsersAddressMapper } from '../../mappers/users.address.mapper';
import { Vendors } from '../models/vendors.entity';
import { UserSubscription } from '../models/user.subscription.entity';

import { UsersAddress } from '../models/users.address.entity';

///////////////////////////////////////////////////////////////////////

export class UsersAddressService extends BaseService {

    //#region Repositories

    _vendorsRepository: Repository<Vendors> = Source.getRepository(Vendors);

_userSubscriptionRepository: Repository<UserSubscription> = Source.getRepository(UserSubscription);


    _usersAddressRepository: Repository<UsersAddress> = Source.getRepository(UsersAddress);

    //#endregion

    public create = async (createModel: UsersAddressCreateModel)
        : Promise<UsersAddressResponseDto> => {

        

        const usersAddress = this._usersAddressRepository.create({
            
            UserId : createModel.UserId,
AddressType : createModel.AddressType,
AddressLine1 : createModel.AddressLine1,
City : createModel.City,
PostalCode : createModel.PostalCode,
IsDefault : createModel.IsDefault,
AddressLine2 : createModel.AddressLine2,
State : createModel.State,

        });
        var record = await this._usersAddressRepository.save(usersAddress);
        const result = UsersAddressMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<UsersAddressResponseDto> => {
        try {
            var usersAddress = await this._usersAddressRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    
                }
            });
            return UsersAddressMapper.toResponseDto(usersAddress);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: UsersAddressSearchFilters)
        : Promise<UsersAddressSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._usersAddressRepository.findAndCount(search);
            const searchResults: UsersAddressSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => UsersAddressMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: UsersAddressUpdateModel)
        : Promise<UsersAddressResponseDto> => {
        try {
            const usersAddress = await this._usersAddressRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!usersAddress) {
                ErrorHandler.throwNotFoundError('Users address not found!');
            }
            
                if (model.UserId !== undefined && model.UserId != null) {
                    usersAddress.UserId = model.UserId;
                }
                
                if (model.AddressType !== undefined && model.AddressType != null) {
                    usersAddress.AddressType = model.AddressType;
                }
                
                if (model.AddressLine1 !== undefined && model.AddressLine1 != null) {
                    usersAddress.AddressLine1 = model.AddressLine1;
                }
                
                if (model.City !== undefined && model.City != null) {
                    usersAddress.City = model.City;
                }
                
                if (model.PostalCode !== undefined && model.PostalCode != null) {
                    usersAddress.PostalCode = model.PostalCode;
                }
                
                if (model.IsDefault !== undefined && model.IsDefault != null) {
                    usersAddress.IsDefault = model.IsDefault;
                }
                
                if (model.AddressLine2 !== undefined && model.AddressLine2 != null) {
                    usersAddress.AddressLine2 = model.AddressLine2;
                }
                
                if (model.State !== undefined && model.State != null) {
                    usersAddress.State = model.State;
                }
                
            
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     usersAddress.Client = client;
            // }
            var record = await this._usersAddressRepository.save(usersAddress);
            const result = UsersAddressMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._usersAddressRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._usersAddressRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: UsersAddressSearchFilters) => {

        var search : FindManyOptions<UsersAddress> = {
            relations : {
                // Client: true
                
            },
            where : {
            },
            select : {
                id      : true,
                UserId: true,
AddressType: true,
AddressLine1: true,
City: true,
PostalCode: true,
IsDefault: true,
AddressLine2: true,
State: true,

                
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
                        
                        if (filters.AddressType) {
                            search.where['AddressType'] = Like(`%${filters.AddressType}%`);
                        }
                        
                        if (filters.AddressLine1) {
                            search.where['AddressLine1'] = Like(`%${filters.AddressLine1}%`);
                        }
                        
                        if (filters.City) {
                            search.where['City'] = Like(`%${filters.City}%`);
                        }
                        
                        if (filters.PostalCode) {
                            search.where['PostalCode'] = Like(`%${filters.PostalCode}%`);
                        }
                        
                        if (filters.IsDefault) {
                            search.where['IsDefault'] = Like(`%${filters.IsDefault}%`);
                        }
                        
                        if (filters.AddressLine2) {
                            search.where['AddressLine2'] = Like(`%${filters.AddressLine2}%`);
                        }
                        
                        if (filters.State) {
                            search.where['State'] = Like(`%${filters.State}%`);
                        }
                        

        return search;
    };

    //#endregion

}
