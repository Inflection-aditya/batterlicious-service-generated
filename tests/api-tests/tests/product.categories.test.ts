import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('ProductCategories API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create product-categories', function (done) {
        loadProductCategoriesCreateModel();
        const createModel = getTestData('ProductCategoriesCreateModel');
        agent
        .post('/api/v1/product-categories')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'PRODUCT_CATEGORIES_ID');
            expect(response.body.Data).to.have.property('CategoryName');
            expect(response.body.Data).to.have.property('CategoryImage');
            expect(response.body.Data).to.have.property('IsActive');
            
            expect(response.body.Data.CategoryName).to.equal(getTestData('ProductCategoriesCreateModel').CategoryName);
            expect(response.body.Data.CategoryImage).to.equal(getTestData('ProductCategoriesCreateModel').CategoryImage);
            expect(response.body.Data.IsActive).to.equal(getTestData('ProductCategoriesCreateModel').IsActive);
            
        })
        .expect(201, done);
    });
    
    it('Get product-categories by id', function (done) {
        agent
        .get(`/api/v1/product-categories/${getTestData('PRODUCT_CATEGORIES_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('CategoryName');
            expect(response.body.Data).to.have.property('CategoryImage');
            expect(response.body.Data).to.have.property('IsActive');
            
            expect(response.body.Data.CategoryName).to.equal(getTestData('ProductCategoriesCreateModel').CategoryName);
            expect(response.body.Data.CategoryImage).to.equal(getTestData('ProductCategoriesCreateModel').CategoryImage);
            expect(response.body.Data.IsActive).to.equal(getTestData('ProductCategoriesCreateModel').IsActive);
            
        })
        .expect(200, done);
    });
    
    it('Search product-categories records', function (done) {
        loadProductCategoriesQueryString();
        agent
        .get(`/api/v1/product-categories/search${loadProductCategoriesQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.ProductCategoriesRecords).to.have.property('TotalCount');
            expect(response.body.Data.ProductCategoriesRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.ProductCategoriesRecords).to.have.property('PageIndex');
            expect(response.body.Data.ProductCategoriesRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.ProductCategoriesRecords).to.have.property('Order');
            expect(response.body.Data.ProductCategoriesRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.ProductCategoriesRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.ProductCategoriesRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update product-categories', function (done) {
        loadProductCategoriesUpdateModel();
        const updateModel = getTestData('ProductCategoriesUpdateModel');
        agent
        .put(`/api/v1/product-categories/${getTestData('PRODUCT_CATEGORIES_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('CategoryName');
            expect(response.body.Data).to.have.property('CategoryImage');
            expect(response.body.Data).to.have.property('IsActive');
            
            expect(response.body.Data.CategoryName).to.equal(getTestData('ProductCategoriesUpdateModel').CategoryName);
            expect(response.body.Data.CategoryImage).to.equal(getTestData('ProductCategoriesUpdateModel').CategoryImage);
            expect(response.body.Data.IsActive).to.equal(getTestData('ProductCategoriesUpdateModel').IsActive);
            
        })
        .expect(200, done);
    });
    
    it('Delete product-categories', function (done) {
        agent
        .delete(`/api/v1/product-categories/${getTestData('PRODUCT_CATEGORIES_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create product-categories again', function (done) {
        loadProductCategoriesCreateModel();
        const createModel = getTestData('ProductCategoriesCreateModel');
        agent
        .post('/api/v1/product-categories')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'PRODUCT_CATEGORIES_ID');
            expect(response.body.Data).to.have.property('CategoryName');
            expect(response.body.Data).to.have.property('CategoryImage');
            expect(response.body.Data).to.have.property('IsActive');
            
            expect(response.body.Data.CategoryName).to.equal(getTestData('ProductCategoriesCreateModel').CategoryName);
            expect(response.body.Data.CategoryImage).to.equal(getTestData('ProductCategoriesCreateModel').CategoryImage);
            expect(response.body.Data.IsActive).to.equal(getTestData('ProductCategoriesCreateModel').IsActive);
            
        })
        .expect(201, done);
    });
});

export const loadProductCategoriesCreateModel = async () => {
    const model = {
        CategoryName: faker.person.fullName(),
        CategoryImage: faker.lorem.paragraph(),
        IsActive: faker.datatype.boolean(),
        
    };
    setTestData(model, 'ProductCategoriesCreateModel');
};

export const loadProductCategoriesUpdateModel = async () => {
    const model = {
        CategoryName: faker.person.fullName(),
        CategoryImage: faker.lorem.paragraph(),
        IsActive: faker.datatype.boolean(),
        
    };
    setTestData(model, 'ProductCategoriesUpdateModel');
};

function loadProductCategoriesQueryString() {
    const queryString = '?';
    return queryString;
}
