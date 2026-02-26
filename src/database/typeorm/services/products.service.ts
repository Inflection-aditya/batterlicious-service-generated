import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    ProductsCreateModel,
    ProductsResponseDto,
    ProductsSearchFilters,
    ProductsSearchResults,
    ProductsUpdateModel } from '../../../domain.types/products.types';
import { ProductsMapper } from '../../mappers/products.mapper';
import { ProductCategories } from '../models/product.categories.entity';
import { Shoppingcart } from '../models/shoppingcart.entity';
import { OrderItems } from '../models/order.items.entity';
import { Vendors } from '../models/vendors.entity';
import { ProductVariants } from '../models/product.variants.entity';
import { UserReviews } from '../models/user.reviews.entity';
import { Inventory } from '../models/inventory.entity';
import { Discounts } from '../models/discounts.entity';

import { Products } from '../models/products.entity';

///////////////////////////////////////////////////////////////////////

export class ProductsService extends BaseService {

    //#region Repositories

    _productCategoriesRepository: Repository<ProductCategories> = Source.getRepository(ProductCategories);

_shoppingcartRepository: Repository<Shoppingcart> = Source.getRepository(Shoppingcart);

_orderItemsRepository: Repository<OrderItems> = Source.getRepository(OrderItems);

_vendorsRepository: Repository<Vendors> = Source.getRepository(Vendors);

_productVariantsRepository: Repository<ProductVariants> = Source.getRepository(ProductVariants);

_userReviewsRepository: Repository<UserReviews> = Source.getRepository(UserReviews);

_inventoryRepository: Repository<Inventory> = Source.getRepository(Inventory);

_discountsRepository: Repository<Discounts> = Source.getRepository(Discounts);


    _productsRepository: Repository<Products> = Source.getRepository(Products);

    //#endregion

    public create = async (createModel: ProductsCreateModel)
        : Promise<ProductsResponseDto> => {

        const productCategories = await this.getProductCategories(createModel.ProductcategoriesId);
const vendors = await this.getVendors(createModel.VendorsId);


        const products = this._productsRepository.create({
            ProductCategories : productCategories,
Vendors : vendors,

            ProductName : createModel.ProductName,
ProductDescription : createModel.ProductDescription,
ProductImage : createModel.ProductImage,
Price : createModel.Price,
IsAvailable : createModel.IsAvailable,
ProductType : createModel.ProductType,
Quantity : createModel.Quantity,
Weight : createModel.Weight,
FinalPrice : createModel.FinalPrice,

        });
        var record = await this._productsRepository.save(products);
        const result = ProductsMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<ProductsResponseDto> => {
        try {
            var products = await this._productsRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    ProductCategories: true,
Vendors: true,

                }
            });
            return ProductsMapper.toResponseDto(products);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: ProductsSearchFilters)
        : Promise<ProductsSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._productsRepository.findAndCount(search);
            const searchResults: ProductsSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => ProductsMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: ProductsUpdateModel)
        : Promise<ProductsResponseDto> => {
        try {
            const products = await this._productsRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!products) {
                ErrorHandler.throwNotFoundError('Products not found!');
            }
            
                if (model.ProductName !== undefined && model.ProductName != null) {
                    products.ProductName = model.ProductName;
                }
                
                if (model.ProductDescription !== undefined && model.ProductDescription != null) {
                    products.ProductDescription = model.ProductDescription;
                }
                
                if (model.ProductImage !== undefined && model.ProductImage != null) {
                    products.ProductImage = model.ProductImage;
                }
                
                if (model.Price !== undefined && model.Price != null) {
                    products.Price = model.Price;
                }
                
                if (model.IsAvailable !== undefined && model.IsAvailable != null) {
                    products.IsAvailable = model.IsAvailable;
                }
                
                if (model.ProductType !== undefined && model.ProductType != null) {
                    products.ProductType = model.ProductType;
                }
                
                if (model.Quantity !== undefined && model.Quantity != null) {
                    products.Quantity = model.Quantity;
                }
                
                if (model.Weight !== undefined && model.Weight != null) {
                    products.Weight = model.Weight;
                }
                
                if (model.FinalPrice !== undefined && model.FinalPrice != null) {
                    products.FinalPrice = model.FinalPrice;
                }
                
            
                if (model.ProductcategoriesId != null) {
                    const productCategories = await this.getProductCategories(model.ProductcategoriesId);
                    products.ProductCategories = productCategories;
                }
                
                if (model.VendorsId != null) {
                    const vendors = await this.getVendors(model.VendorsId);
                    products.Vendors = vendors;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     products.Client = client;
            // }
            var record = await this._productsRepository.save(products);
            const result = ProductsMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._productsRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._productsRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: ProductsSearchFilters) => {

        var search : FindManyOptions<Products> = {
            relations : {
                // Client: true
                ProductCategories: true,
Vendors: true,

            },
            where : {
            },
            select : {
                id      : true,
                ProductName: true,
ProductDescription: true,
ProductImage: true,
Price: true,
IsAvailable: true,
ProductType: true,
Quantity: true,
Weight: true,
FinalPrice: true,

                ProductCategories: {
id: true,
CategoryName: true,
CategoryImage: true,
IsActive: true,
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
        
                        if (filters.ProductName) {
                            search.where['ProductName'] = Like(`%${filters.ProductName}%`);
                        }
                        
                        if (filters.ProductDescription) {
                            search.where['ProductDescription'] = Like(`%${filters.ProductDescription}%`);
                        }
                        
                        if (filters.ProductImage) {
                            search.where['ProductImage'] = Like(`%${filters.ProductImage}%`);
                        }
                        
                        if (filters.Price) {
                            search.where['Price'] = Like(`%${filters.Price}%`);
                        }
                        
                        if (filters.IsAvailable) {
                            search.where['IsAvailable'] = Like(`%${filters.IsAvailable}%`);
                        }
                        
                        if (filters.ProductType) {
                            search.where['ProductType'] = Like(`%${filters.ProductType}%`);
                        }
                        
                        if (filters.Quantity) {
                            search.where['Quantity'] = Like(`%${filters.Quantity}%`);
                        }
                        
                        if (filters.Weight) {
                            search.where['Weight'] = Like(`%${filters.Weight}%`);
                        }
                        
                        if (filters.FinalPrice) {
                            search.where['FinalPrice'] = Like(`%${filters.FinalPrice}%`);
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
