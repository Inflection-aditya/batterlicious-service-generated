import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    ProductCategoriesCreateModel,
    ProductCategoriesResponseDto,
    ProductCategoriesSearchFilters,
    ProductCategoriesSearchResults,
    ProductCategoriesUpdateModel } from '../../../domain.types/product.categories.types';
import { ProductCategoriesMapper } from '../../mappers/product.categories.mapper';
import { Products } from '../models/products.entity';
import { Discounts } from '../models/discounts.entity';

import { ProductCategories } from '../models/product.categories.entity';

///////////////////////////////////////////////////////////////////////

export class ProductCategoriesService extends BaseService {

    //#region Repositories

    _productsRepository: Repository<Products> = Source.getRepository(Products);

_discountsRepository: Repository<Discounts> = Source.getRepository(Discounts);


    _productCategoriesRepository: Repository<ProductCategories> = Source.getRepository(ProductCategories);

    //#endregion

    public create = async (createModel: ProductCategoriesCreateModel)
        : Promise<ProductCategoriesResponseDto> => {

        

        const productCategories = this._productCategoriesRepository.create({
            
            CategoryName : createModel.CategoryName,
CategoryImage : createModel.CategoryImage,
IsActive : createModel.IsActive,

        });
        var record = await this._productCategoriesRepository.save(productCategories);
        const result = ProductCategoriesMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<ProductCategoriesResponseDto> => {
        try {
            var productCategories = await this._productCategoriesRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    
                }
            });
            return ProductCategoriesMapper.toResponseDto(productCategories);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: ProductCategoriesSearchFilters)
        : Promise<ProductCategoriesSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._productCategoriesRepository.findAndCount(search);
            const searchResults: ProductCategoriesSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => ProductCategoriesMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: ProductCategoriesUpdateModel)
        : Promise<ProductCategoriesResponseDto> => {
        try {
            const productCategories = await this._productCategoriesRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!productCategories) {
                ErrorHandler.throwNotFoundError('Product categories not found!');
            }
            
                if (model.CategoryName !== undefined && model.CategoryName != null) {
                    productCategories.CategoryName = model.CategoryName;
                }
                
                if (model.CategoryImage !== undefined && model.CategoryImage != null) {
                    productCategories.CategoryImage = model.CategoryImage;
                }
                
                if (model.IsActive !== undefined && model.IsActive != null) {
                    productCategories.IsActive = model.IsActive;
                }
                
            
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     productCategories.Client = client;
            // }
            var record = await this._productCategoriesRepository.save(productCategories);
            const result = ProductCategoriesMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._productCategoriesRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._productCategoriesRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: ProductCategoriesSearchFilters) => {

        var search : FindManyOptions<ProductCategories> = {
            relations : {
                // Client: true
                
            },
            where : {
            },
            select : {
                id      : true,
                CategoryName: true,
CategoryImage: true,
IsActive: true,

                
                // Client       : {
                //     id  : true,
                //     Name: true,
                //     Code: true,
                // },
                CreatedAt  : true,
                UpdatedAt  : true,
            }
        };
        
                        if (filters.CategoryName) {
                            search.where['CategoryName'] = Like(`%${filters.CategoryName}%`);
                        }
                        
                        if (filters.CategoryImage) {
                            search.where['CategoryImage'] = Like(`%${filters.CategoryImage}%`);
                        }
                        
                        if (filters.IsActive) {
                            search.where['IsActive'] = Like(`%${filters.IsActive}%`);
                        }
                        

        return search;
    };

    //#endregion

}
