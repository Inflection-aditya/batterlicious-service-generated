import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('Products API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create products', function (done) {
        loadProductsCreateModel();
        const createModel = getTestData('ProductsCreateModel');
        agent
        .post('/api/v1/products')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'PRODUCTS_ID');
            expect(response.body.Data).to.have.property('ProductcategoriesId');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('ProductName');
            expect(response.body.Data).to.have.property('ProductDescription');
            expect(response.body.Data).to.have.property('ProductImage');
            expect(response.body.Data).to.have.property('Price');
            expect(response.body.Data).to.have.property('IsAvailable');
            expect(response.body.Data).to.have.property('ProductType');
            expect(response.body.Data).to.have.property('Quantity');
            expect(response.body.Data).to.have.property('Weight');
            expect(response.body.Data).to.have.property('FinalPrice');
            
            expect(response.body.Data.ProductcategoriesId).to.equal(getTestData('ProductsCreateModel').ProductcategoriesId);
            expect(response.body.Data.VendorsId).to.equal(getTestData('ProductsCreateModel').VendorsId);
            expect(response.body.Data.ProductName).to.equal(getTestData('ProductsCreateModel').ProductName);
            expect(response.body.Data.ProductDescription).to.equal(getTestData('ProductsCreateModel').ProductDescription);
            expect(response.body.Data.ProductImage).to.equal(getTestData('ProductsCreateModel').ProductImage);
            expect(response.body.Data.Price).to.equal(getTestData('ProductsCreateModel').Price);
            expect(response.body.Data.IsAvailable).to.equal(getTestData('ProductsCreateModel').IsAvailable);
            expect(response.body.Data.ProductType).to.equal(getTestData('ProductsCreateModel').ProductType);
            expect(response.body.Data.Quantity).to.equal(getTestData('ProductsCreateModel').Quantity);
            expect(response.body.Data.Weight).to.equal(getTestData('ProductsCreateModel').Weight);
            expect(response.body.Data.FinalPrice).to.equal(getTestData('ProductsCreateModel').FinalPrice);
            
        })
        .expect(201, done);
    });
    
    it('Get products by id', function (done) {
        agent
        .get(`/api/v1/products/${getTestData('PRODUCTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('ProductcategoriesId');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('ProductName');
            expect(response.body.Data).to.have.property('ProductDescription');
            expect(response.body.Data).to.have.property('ProductImage');
            expect(response.body.Data).to.have.property('Price');
            expect(response.body.Data).to.have.property('IsAvailable');
            expect(response.body.Data).to.have.property('ProductType');
            expect(response.body.Data).to.have.property('Quantity');
            expect(response.body.Data).to.have.property('Weight');
            expect(response.body.Data).to.have.property('FinalPrice');
            
            expect(response.body.Data.ProductcategoriesId).to.equal(getTestData('ProductsCreateModel').ProductcategoriesId);
            expect(response.body.Data.VendorsId).to.equal(getTestData('ProductsCreateModel').VendorsId);
            expect(response.body.Data.ProductName).to.equal(getTestData('ProductsCreateModel').ProductName);
            expect(response.body.Data.ProductDescription).to.equal(getTestData('ProductsCreateModel').ProductDescription);
            expect(response.body.Data.ProductImage).to.equal(getTestData('ProductsCreateModel').ProductImage);
            expect(response.body.Data.Price).to.equal(getTestData('ProductsCreateModel').Price);
            expect(response.body.Data.IsAvailable).to.equal(getTestData('ProductsCreateModel').IsAvailable);
            expect(response.body.Data.ProductType).to.equal(getTestData('ProductsCreateModel').ProductType);
            expect(response.body.Data.Quantity).to.equal(getTestData('ProductsCreateModel').Quantity);
            expect(response.body.Data.Weight).to.equal(getTestData('ProductsCreateModel').Weight);
            expect(response.body.Data.FinalPrice).to.equal(getTestData('ProductsCreateModel').FinalPrice);
            
        })
        .expect(200, done);
    });
    
    it('Search products records', function (done) {
        loadProductsQueryString();
        agent
        .get(`/api/v1/products/search${loadProductsQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.ProductsRecords).to.have.property('TotalCount');
            expect(response.body.Data.ProductsRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.ProductsRecords).to.have.property('PageIndex');
            expect(response.body.Data.ProductsRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.ProductsRecords).to.have.property('Order');
            expect(response.body.Data.ProductsRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.ProductsRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.ProductsRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update products', function (done) {
        loadProductsUpdateModel();
        const updateModel = getTestData('ProductsUpdateModel');
        agent
        .put(`/api/v1/products/${getTestData('PRODUCTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('ProductcategoriesId');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('ProductName');
            expect(response.body.Data).to.have.property('ProductDescription');
            expect(response.body.Data).to.have.property('ProductImage');
            expect(response.body.Data).to.have.property('Price');
            expect(response.body.Data).to.have.property('IsAvailable');
            expect(response.body.Data).to.have.property('ProductType');
            expect(response.body.Data).to.have.property('Quantity');
            expect(response.body.Data).to.have.property('Weight');
            expect(response.body.Data).to.have.property('FinalPrice');
            
            expect(response.body.Data.ProductcategoriesId).to.equal(getTestData('ProductsUpdateModel').ProductcategoriesId);
            expect(response.body.Data.VendorsId).to.equal(getTestData('ProductsUpdateModel').VendorsId);
            expect(response.body.Data.ProductName).to.equal(getTestData('ProductsUpdateModel').ProductName);
            expect(response.body.Data.ProductDescription).to.equal(getTestData('ProductsUpdateModel').ProductDescription);
            expect(response.body.Data.ProductImage).to.equal(getTestData('ProductsUpdateModel').ProductImage);
            expect(response.body.Data.Price).to.equal(getTestData('ProductsUpdateModel').Price);
            expect(response.body.Data.IsAvailable).to.equal(getTestData('ProductsUpdateModel').IsAvailable);
            expect(response.body.Data.ProductType).to.equal(getTestData('ProductsUpdateModel').ProductType);
            expect(response.body.Data.Quantity).to.equal(getTestData('ProductsUpdateModel').Quantity);
            expect(response.body.Data.Weight).to.equal(getTestData('ProductsUpdateModel').Weight);
            expect(response.body.Data.FinalPrice).to.equal(getTestData('ProductsUpdateModel').FinalPrice);
            
        })
        .expect(200, done);
    });
    
    it('Delete products', function (done) {
        agent
        .delete(`/api/v1/products/${getTestData('PRODUCTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create products again', function (done) {
        loadProductsCreateModel();
        const createModel = getTestData('ProductsCreateModel');
        agent
        .post('/api/v1/products')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'PRODUCTS_ID');
            expect(response.body.Data).to.have.property('ProductcategoriesId');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('ProductName');
            expect(response.body.Data).to.have.property('ProductDescription');
            expect(response.body.Data).to.have.property('ProductImage');
            expect(response.body.Data).to.have.property('Price');
            expect(response.body.Data).to.have.property('IsAvailable');
            expect(response.body.Data).to.have.property('ProductType');
            expect(response.body.Data).to.have.property('Quantity');
            expect(response.body.Data).to.have.property('Weight');
            expect(response.body.Data).to.have.property('FinalPrice');
            
            expect(response.body.Data.ProductcategoriesId).to.equal(getTestData('ProductsCreateModel').ProductcategoriesId);
            expect(response.body.Data.VendorsId).to.equal(getTestData('ProductsCreateModel').VendorsId);
            expect(response.body.Data.ProductName).to.equal(getTestData('ProductsCreateModel').ProductName);
            expect(response.body.Data.ProductDescription).to.equal(getTestData('ProductsCreateModel').ProductDescription);
            expect(response.body.Data.ProductImage).to.equal(getTestData('ProductsCreateModel').ProductImage);
            expect(response.body.Data.Price).to.equal(getTestData('ProductsCreateModel').Price);
            expect(response.body.Data.IsAvailable).to.equal(getTestData('ProductsCreateModel').IsAvailable);
            expect(response.body.Data.ProductType).to.equal(getTestData('ProductsCreateModel').ProductType);
            expect(response.body.Data.Quantity).to.equal(getTestData('ProductsCreateModel').Quantity);
            expect(response.body.Data.Weight).to.equal(getTestData('ProductsCreateModel').Weight);
            expect(response.body.Data.FinalPrice).to.equal(getTestData('ProductsCreateModel').FinalPrice);
            
        })
        .expect(201, done);
    });
});

export const loadProductsCreateModel = async () => {
    const model = {
        ProductcategoriesId: getTestData("PRODUCT_CATEGORIES_ID"),
        VendorsId: getTestData("VENDORS_ID"),
        ProductName: faker.person.fullName(),
        ProductDescription: faker.word.words({ count: { min: 1, max: 2 } }),
        ProductImage: faker.lorem.paragraph(),
        Price: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        IsAvailable: faker.datatype.boolean(),
        ProductType: faker.lorem.sentence(3),
        Quantity: faker.number.int({ min: 1, max: 10000 }),
        Weight: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        FinalPrice: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        
    };
    setTestData(model, 'ProductsCreateModel');
};

export const loadProductsUpdateModel = async () => {
    const model = {
        ProductcategoriesId: getTestData("PRODUCT_CATEGORIES_ID"),
        VendorsId: getTestData("VENDORS_ID"),
        ProductName: faker.person.fullName(),
        ProductDescription: faker.word.words({ count: { min: 1, max: 2 } }),
        ProductImage: faker.lorem.paragraph(),
        Price: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        IsAvailable: faker.datatype.boolean(),
        ProductType: faker.lorem.sentence(3),
        Quantity: faker.number.int({ min: 1, max: 10000 }),
        Weight: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        FinalPrice: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        
    };
    setTestData(model, 'ProductsUpdateModel');
};

function loadProductsQueryString() {
    const queryString = '?';
    return queryString;
}
