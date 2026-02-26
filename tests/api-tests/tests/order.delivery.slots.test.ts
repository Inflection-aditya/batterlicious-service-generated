import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('OrderDeliverySlots API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create order-delivery-slots', function (done) {
        loadOrderDeliverySlotsCreateModel();
        const createModel = getTestData('OrderDeliverySlotsCreateModel');
        agent
        .post('/api/v1/order-delivery-slots')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'ORDER_DELIVERY_SLOTS_ID');
            expect(response.body.Data).to.have.property('DeliverySlotsId');
            expect(response.body.Data).to.have.property('BookedAt');
            
            expect(response.body.Data.DeliverySlotsId).to.equal(getTestData('OrderDeliverySlotsCreateModel').DeliverySlotsId);
            expect(response.body.Data.BookedAt).to.equal(getTestData('OrderDeliverySlotsCreateModel').BookedAt);
            
        })
        .expect(201, done);
    });
    
    it('Get order-delivery-slots by id', function (done) {
        agent
        .get(`/api/v1/order-delivery-slots/${getTestData('ORDER_DELIVERY_SLOTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('DeliverySlotsId');
            expect(response.body.Data).to.have.property('BookedAt');
            
            expect(response.body.Data.DeliverySlotsId).to.equal(getTestData('OrderDeliverySlotsCreateModel').DeliverySlotsId);
            expect(response.body.Data.BookedAt).to.equal(getTestData('OrderDeliverySlotsCreateModel').BookedAt);
            
        })
        .expect(200, done);
    });
    
    it('Search order-delivery-slots records', function (done) {
        loadOrderDeliverySlotsQueryString();
        agent
        .get(`/api/v1/order-delivery-slots/search${loadOrderDeliverySlotsQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.OrderDeliverySlotsRecords).to.have.property('TotalCount');
            expect(response.body.Data.OrderDeliverySlotsRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.OrderDeliverySlotsRecords).to.have.property('PageIndex');
            expect(response.body.Data.OrderDeliverySlotsRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.OrderDeliverySlotsRecords).to.have.property('Order');
            expect(response.body.Data.OrderDeliverySlotsRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.OrderDeliverySlotsRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.OrderDeliverySlotsRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update order-delivery-slots', function (done) {
        loadOrderDeliverySlotsUpdateModel();
        const updateModel = getTestData('OrderDeliverySlotsUpdateModel');
        agent
        .put(`/api/v1/order-delivery-slots/${getTestData('ORDER_DELIVERY_SLOTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('DeliverySlotsId');
            expect(response.body.Data).to.have.property('BookedAt');
            
            expect(response.body.Data.DeliverySlotsId).to.equal(getTestData('OrderDeliverySlotsUpdateModel').DeliverySlotsId);
            expect(response.body.Data.BookedAt).to.equal(getTestData('OrderDeliverySlotsUpdateModel').BookedAt);
            
        })
        .expect(200, done);
    });
    
    it('Delete order-delivery-slots', function (done) {
        agent
        .delete(`/api/v1/order-delivery-slots/${getTestData('ORDER_DELIVERY_SLOTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create order-delivery-slots again', function (done) {
        loadOrderDeliverySlotsCreateModel();
        const createModel = getTestData('OrderDeliverySlotsCreateModel');
        agent
        .post('/api/v1/order-delivery-slots')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'ORDER_DELIVERY_SLOTS_ID');
            expect(response.body.Data).to.have.property('DeliverySlotsId');
            expect(response.body.Data).to.have.property('BookedAt');
            
            expect(response.body.Data.DeliverySlotsId).to.equal(getTestData('OrderDeliverySlotsCreateModel').DeliverySlotsId);
            expect(response.body.Data.BookedAt).to.equal(getTestData('OrderDeliverySlotsCreateModel').BookedAt);
            
        })
        .expect(201, done);
    });
});

export const loadOrderDeliverySlotsCreateModel = async () => {
    const model = {
        DeliverySlotsId: getTestData("DELIVERY_SLOTS_ID"),
        BookedAt: faker.date.past().toISOString(),
        
    };
    setTestData(model, 'OrderDeliverySlotsCreateModel');
};

export const loadOrderDeliverySlotsUpdateModel = async () => {
    const model = {
        DeliverySlotsId: getTestData("DELIVERY_SLOTS_ID"),
        BookedAt: faker.date.past().toISOString(),
        
    };
    setTestData(model, 'OrderDeliverySlotsUpdateModel');
};

function loadOrderDeliverySlotsQueryString() {
    const queryString = '?';
    return queryString;
}
