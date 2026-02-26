import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    UserWalletsCreateModel,
    UserWalletsResponseDto,
    UserWalletsSearchFilters,
    UserWalletsSearchResults,
    UserWalletsUpdateModel } from '../../../domain.types/user.wallets.types';
import { UserWalletsMapper } from '../../mappers/user.wallets.mapper';
import { WalletTransactions } from '../models/wallet.transactions.entity';

import { UserWallets } from '../models/user.wallets.entity';

///////////////////////////////////////////////////////////////////////

export class UserWalletsService extends BaseService {

    //#region Repositories

    _walletTransactionsRepository: Repository<WalletTransactions> = Source.getRepository(WalletTransactions);


    _userWalletsRepository: Repository<UserWallets> = Source.getRepository(UserWallets);

    //#endregion

    public create = async (createModel: UserWalletsCreateModel)
        : Promise<UserWalletsResponseDto> => {

        

        const userWallets = this._userWalletsRepository.create({
            
            UserId : createModel.UserId,
Balance : createModel.Balance,

        });
        var record = await this._userWalletsRepository.save(userWallets);
        const result = UserWalletsMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<UserWalletsResponseDto> => {
        try {
            var userWallets = await this._userWalletsRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    
                }
            });
            return UserWalletsMapper.toResponseDto(userWallets);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: UserWalletsSearchFilters)
        : Promise<UserWalletsSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._userWalletsRepository.findAndCount(search);
            const searchResults: UserWalletsSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => UserWalletsMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: UserWalletsUpdateModel)
        : Promise<UserWalletsResponseDto> => {
        try {
            const userWallets = await this._userWalletsRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!userWallets) {
                ErrorHandler.throwNotFoundError('User wallets not found!');
            }
            
                if (model.UserId !== undefined && model.UserId != null) {
                    userWallets.UserId = model.UserId;
                }
                
                if (model.Balance !== undefined && model.Balance != null) {
                    userWallets.Balance = model.Balance;
                }
                
            
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     userWallets.Client = client;
            // }
            var record = await this._userWalletsRepository.save(userWallets);
            const result = UserWalletsMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._userWalletsRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._userWalletsRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: UserWalletsSearchFilters) => {

        var search : FindManyOptions<UserWallets> = {
            relations : {
                // Client: true
                
            },
            where : {
            },
            select : {
                id      : true,
                UserId: true,
Balance: true,

                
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
                        
                        if (filters.Balance) {
                            search.where['Balance'] = Like(`%${filters.Balance}%`);
                        }
                        

        return search;
    };

    //#endregion

}
