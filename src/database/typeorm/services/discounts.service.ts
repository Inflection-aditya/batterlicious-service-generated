import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    DiscountsCreateModel,
    DiscountsResponseDto,
    DiscountsSearchFilters,
    DiscountsSearchResults,
    DiscountsUpdateModel } from '../../../domain.types/discounts.types';
import { DiscountsMapper } from '../../mappers/discounts.mapper';
import { ProductCategories } from '../models/product.categories.entity';
import { Products } from '../models/products.entity';
import { Vendors } from '../models/vendors.entity';
import { DiscountUsage } from '../models/discount.usage.entity';
import { Order } from '../models/order.entity';

import { Discounts } from '../models/discounts.entity';

///////////////////////////////////////////////////////////////////////

export class DiscountsService extends BaseService {

    //#region Repositories

    _productCategoriesRepository: Repository<ProductCategories> = Source.getRepository(ProductCategories);

_productsRepository: Repository<Products> = Source.getRepository(Products);

_vendorsRepository: Repository<Vendors> = Source.getRepository(Vendors);

_discountUsageRepository: Repository<DiscountUsage> = Source.getRepository(DiscountUsage);

_orderRepository: Repository<Order> = Source.getRepository(Order);


    _discountsRepository: Repository<Discounts> = Source.getRepository(Discounts);

    //#endregion

    public create = async (createModel: DiscountsCreateModel)
        : Promise<DiscountsResponseDto> => {

        const productCategories = await this.getProductCategories(createModel.ProductCategoriesId);
const products = await this.getProducts(createModel.ProductsId);
const vendors = await this.getVendors(createModel.VendorsId);


        const discounts = this._discountsRepository.create({
            ProductCategories : productCategories,
Products : products,
Vendors : vendors,

            DiscountName : createModel.DiscountName,
DiscountType : createModel.DiscountType,
DiscountValue : createModel.DiscountValue,
MaxDiscountAmount : createModel.MaxDiscountAmount,
MinPurchaseAmount : createModel.MinPurchaseAmount,
ApplicableTo : createModel.ApplicableTo,
CounponCode : createModel.CounponCode,
UsageLimit : createModel.UsageLimit,
ValidFrom : createModel.ValidFrom,
ValidTo : createModel.ValidTo,

        });
        var record = await this._discountsRepository.save(discounts);
        const result = DiscountsMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<DiscountsResponseDto> => {
        try {
            var discounts = await this._discountsRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    ProductCategories: true,
Products: true,
Vendors: true,

                }
            });
            return DiscountsMapper.toResponseDto(discounts);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: DiscountsSearchFilters)
        : Promise<DiscountsSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._discountsRepository.findAndCount(search);
            const searchResults: DiscountsSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => DiscountsMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: DiscountsUpdateModel)
        : Promise<DiscountsResponseDto> => {
        try {
            const discounts = await this._discountsRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!discounts) {
                ErrorHandler.throwNotFoundError('Discounts not found!');
            }
            
                if (model.DiscountName !== undefined && model.DiscountName != null) {
                    discounts.DiscountName = model.DiscountName;
                }
                
                if (model.DiscountType !== undefined && model.DiscountType != null) {
                    discounts.DiscountType = model.DiscountType;
                }
                
                if (model.DiscountValue !== undefined && model.DiscountValue != null) {
                    discounts.DiscountValue = model.DiscountValue;
                }
                
                if (model.MaxDiscountAmount !== undefined && model.MaxDiscountAmount != null) {
                    discounts.MaxDiscountAmount = model.MaxDiscountAmount;
                }
                
                if (model.MinPurchaseAmount !== undefined && model.MinPurchaseAmount != null) {
                    discounts.MinPurchaseAmount = model.MinPurchaseAmount;
                }
                
                if (model.ApplicableTo !== undefined && model.ApplicableTo != null) {
                    discounts.ApplicableTo = model.ApplicableTo;
                }
                
                if (model.CounponCode !== undefined && model.CounponCode != null) {
                    discounts.CounponCode = model.CounponCode;
                }
                
                if (model.UsageLimit !== undefined && model.UsageLimit != null) {
                    discounts.UsageLimit = model.UsageLimit;
                }
                
                if (model.ValidFrom !== undefined && model.ValidFrom != null) {
                    discounts.ValidFrom = model.ValidFrom;
                }
                
                if (model.ValidTo !== undefined && model.ValidTo != null) {
                    discounts.ValidTo = model.ValidTo;
                }
                
            
                if (model.ProductCategoriesId != null) {
                    const productCategories = await this.getProductCategories(model.ProductCategoriesId);
                    discounts.ProductCategories = productCategories;
                }
                
                if (model.ProductsId != null) {
                    const products = await this.getProducts(model.ProductsId);
                    discounts.Products = products;
                }
                
                if (model.VendorsId != null) {
                    const vendors = await this.getVendors(model.VendorsId);
                    discounts.Vendors = vendors;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     discounts.Client = client;
            // }
            var record = await this._discountsRepository.save(discounts);
            const result = DiscountsMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._discountsRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._discountsRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: DiscountsSearchFilters) => {

        var search : FindManyOptions<Discounts> = {
            relations : {
                // Client: true
                ProductCategories: true,
Products: true,
Vendors: true,

            },
            where : {
            },
            select : {
                id      : true,
                DiscountName: true,
DiscountType: true,
DiscountValue: true,
MaxDiscountAmount: true,
MinPurchaseAmount: true,
ApplicableTo: true,
CounponCode: true,
UsageLimit: true,
ValidFrom: true,
ValidTo: true,

                ProductCategories: {
id: true,
CategoryName: true,
CategoryImage: true,
IsActive: true,
},
Products: {
id: true,
ProductName: true,
ProductDescription: true,
ProductImage: true,
Price: true,
IsAvailable: true,
ProductType: true,
Quantity: true,
Weight: true,
FinalPrice: true,
},
Vendors: {
id: true,
BusinessName: true,
BusinessType: true,
Description: true,
Logo: true,
ContactPhone: true,
ContactEmail: true,
OpeningHours: true,
Rating: true,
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
        
                        if (filters.DiscountName) {
                            search.where['DiscountName'] = Like(`%${filters.DiscountName}%`);
                        }
                        
                        if (filters.DiscountType) {
                            search.where['DiscountType'] = Like(`%${filters.DiscountType}%`);
                        }
                        
                        if (filters.DiscountValue) {
                            search.where['DiscountValue'] = Like(`%${filters.DiscountValue}%`);
                        }
                        
                        if (filters.MaxDiscountAmount) {
                            search.where['MaxDiscountAmount'] = Like(`%${filters.MaxDiscountAmount}%`);
                        }
                        
                        if (filters.MinPurchaseAmount) {
                            search.where['MinPurchaseAmount'] = Like(`%${filters.MinPurchaseAmount}%`);
                        }
                        
                        if (filters.ApplicableTo) {
                            search.where['ApplicableTo'] = Like(`%${filters.ApplicableTo}%`);
                        }
                        
                        if (filters.CounponCode) {
                            search.where['CounponCode'] = Like(`%${filters.CounponCode}%`);
                        }
                        
                        if (filters.UsageLimit) {
                            search.where['UsageLimit'] = Like(`%${filters.UsageLimit}%`);
                        }
                        
                        if (filters.ValidFrom) {
                            search.where['ValidFrom'] = Like(`%${filters.ValidFrom}%`);
                        }
                        
                        if (filters.ValidTo) {
                            search.where['ValidTo'] = Like(`%${filters.ValidTo}%`);
                        }
                        

        return search;
    };

    //#endregion

                private async getProductCategories(productCategoriesId: uuid) {
                    const productCategories = await this._productCategoriesRepository.findOne({
                        where: {
                            id: productCategoriesId
                        }
                    });
                    if (!productCategories) {
                        ErrorHandler.throwNotFoundError('ProductCategories cannot be found');
                    }
                    return productCategories;
                }
                
                private async getProducts(productsId: uuid) {
                    const products = await this._productsRepository.findOne({
                        where: {
                            id: productsId
                        }
                    });
                    if (!products) {
                        ErrorHandler.throwNotFoundError('Products cannot be found');
                    }
                    return products;
                }
                
                private async getVendors(vendorsId: uuid) {
                    const vendors = await this._vendorsRepository.findOne({
                        where: {
                            id: vendorsId
                        }
                    });
                    if (!vendors) {
                        ErrorHandler.throwNotFoundError('Vendors cannot be found');
                    }
                    return vendors;
                }
                
}
