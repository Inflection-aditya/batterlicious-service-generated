import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('OrderHistory API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create order-histories', function (done) {
        loadOrderHistoryCreateModel();
        const createModel = getTestData('OrderHistoryCreateModel');
        agent
        .post('/api/v1/order-histories')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'ORDER_HISTORY_ID');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('Status');
            expect(response.body.Data).to.have.property('PreviousStatus');
            expect(response.body.Data).to.have.property('StatusNote');
            expect(response.body.Data).to.have.property('UpdatedBy');
            
            expect(response.body.Data.OrderId).to.equal(getTestData('OrderHistoryCreateModel').OrderId);
            expect(response.body.Data.Status).to.equal(getTestData('OrderHistoryCreateModel').Status);
            expect(response.body.Data.PreviousStatus).to.equal(getTestData('OrderHistoryCreateModel').PreviousStatus);
            expect(response.body.Data.StatusNote).to.equal(getTestData('OrderHistoryCreateModel').StatusNote);
            expect(response.body.Data.UpdatedBy).to.equal(getTestData('OrderHistoryCreateModel').UpdatedBy);
            
        })
        .expect(201, done);
    });
    
    it('Get order-histories by id', function (done) {
        agent
        .get(`/api/v1/order-histories/${getTestData('ORDER_HISTORY_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('Status');
            expect(response.body.Data).to.have.property('PreviousStatus');
            expect(response.body.Data).to.have.property('StatusNote');
            expect(response.body.Data).to.have.property('UpdatedBy');
            
            expect(response.body.Data.OrderId).to.equal(getTestData('OrderHistoryCreateModel').OrderId);
            expect(response.body.Data.Status).to.equal(getTestData('OrderHistoryCreateModel').Status);
            expect(response.body.Data.PreviousStatus).to.equal(getTestData('OrderHistoryCreateModel').PreviousStatus);
            expect(response.body.Data.StatusNote).to.equal(getTestData('OrderHistoryCreateModel').StatusNote);
            expect(response.body.Data.UpdatedBy).to.equal(getTestData('OrderHistoryCreateModel').UpdatedBy);
            
        })
        .expect(200, done);
    });
    
    it('Search order-histories records', function (done) {
        loadOrderHistoryQueryString();
        agent
        .get(`/api/v1/order-histories/search${loadOrderHistoryQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.OrderHistoryRecords).to.have.property('TotalCount');
            expect(response.body.Data.OrderHistoryRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.OrderHistoryRecords).to.have.property('PageIndex');
            expect(response.body.Data.OrderHistoryRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.OrderHistoryRecords).to.have.property('Order');
            expect(response.body.Data.OrderHistoryRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.OrderHistoryRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.OrderHistoryRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update order-histories', function (done) {
        loadOrderHistoryUpdateModel();
        const updateModel = getTestData('OrderHistoryUpdateModel');
        agent
        .put(`/api/v1/order-histories/${getTestData('ORDER_HISTORY_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('Status');
            expect(response.body.Data).to.have.property('PreviousStatus');
            expect(response.body.Data).to.have.property('StatusNote');
            expect(response.body.Data).to.have.property('UpdatedBy');
            
            expect(response.body.Data.OrderId).to.equal(getTestData('OrderHistoryUpdateModel').OrderId);
            expect(response.body.Data.Status).to.equal(getTestData('OrderHistoryUpdateModel').Status);
            expect(response.body.Data.PreviousStatus).to.equal(getTestData('OrderHistoryUpdateModel').PreviousStatus);
            expect(response.body.Data.StatusNote).to.equal(getTestData('OrderHistoryUpdateModel').StatusNote);
            expect(response.body.Data.UpdatedBy).to.equal(getTestData('OrderHistoryUpdateModel').UpdatedBy);
            
        })
        .expect(200, done);
    });
    
    it('Delete order-histories', function (done) {
        agent
        .delete(`/api/v1/order-histories/${getTestData('ORDER_HISTORY_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create order-histories again', function (done) {
        loadOrderHistoryCreateModel();
        const createModel = getTestData('OrderHistoryCreateModel');
        agent
        .post('/api/v1/order-histories')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'ORDER_HISTORY_ID');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('Status');
            expect(response.body.Data).to.have.property('PreviousStatus');
            expect(response.body.Data).to.have.property('StatusNote');
            expect(response.body.Data).to.have.property('UpdatedBy');
            
            expect(response.body.Data.OrderId).to.equal(getTestData('OrderHistoryCreateModel').OrderId);
            expect(response.body.Data.Status).to.equal(getTestData('OrderHistoryCreateModel').Status);
            expect(response.body.Data.PreviousStatus).to.equal(getTestData('OrderHistoryCreateModel').PreviousStatus);
            expect(response.body.Data.StatusNote).to.equal(getTestData('OrderHistoryCreateModel').StatusNote);
            expect(response.body.Data.UpdatedBy).to.equal(getTestData('OrderHistoryCreateModel').UpdatedBy);
            
        })
        .expect(201, done);
    });
});

export const loadOrderHistoryCreateModel = async () => {
    const model = {
        OrderId: getTestData("ORDER_ID"),
        Status: faker.lorem.sentence(3),
        PreviousStatus: faker.lorem.sentence(3),
        StatusNote: faker.lorem.sentence(3),
        UpdatedBy: faker.lorem.sentence(3),
        
    };
    setTestData(model, 'OrderHistoryCreateModel');
};

export const loadOrderHistoryUpdateModel = async () => {
    const model = {
        OrderId: getTestData("ORDER_ID"),
        Status: faker.lorem.sentence(3),
        PreviousStatus: faker.lorem.sentence(3),
        StatusNote: faker.lorem.sentence(3),
        UpdatedBy: faker.lorem.sentence(3),
        
    };
    setTestData(model, 'OrderHistoryUpdateModel');
};

function loadOrderHistoryQueryString() {
    const queryString = '?';
    return queryString;
}
