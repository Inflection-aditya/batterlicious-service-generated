import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('PaymentMethods API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create payment-methods', function (done) {
        loadPaymentMethodsCreateModel();
        const createModel = getTestData('PaymentMethodsCreateModel');
        agent
        .post('/api/v1/payment-methods')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'PAYMENT_METHODS_ID');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('MethodType');
            expect(response.body.Data).to.have.property('MethodName');
            expect(response.body.Data).to.have.property('IsDefualt');
            expect(response.body.Data).to.have.property('IsActive');
            
            expect(response.body.Data.UserId).to.equal(getTestData('PaymentMethodsCreateModel').UserId);
            expect(response.body.Data.MethodType).to.equal(getTestData('PaymentMethodsCreateModel').MethodType);
            expect(response.body.Data.MethodName).to.equal(getTestData('PaymentMethodsCreateModel').MethodName);
            expect(response.body.Data.IsDefualt).to.equal(getTestData('PaymentMethodsCreateModel').IsDefualt);
            expect(response.body.Data.IsActive).to.equal(getTestData('PaymentMethodsCreateModel').IsActive);
            
        })
        .expect(201, done);
    });
    
    it('Get payment-methods by id', function (done) {
        agent
        .get(`/api/v1/payment-methods/${getTestData('PAYMENT_METHODS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('MethodType');
            expect(response.body.Data).to.have.property('MethodName');
            expect(response.body.Data).to.have.property('IsDefualt');
            expect(response.body.Data).to.have.property('IsActive');
            
            expect(response.body.Data.UserId).to.equal(getTestData('PaymentMethodsCreateModel').UserId);
            expect(response.body.Data.MethodType).to.equal(getTestData('PaymentMethodsCreateModel').MethodType);
            expect(response.body.Data.MethodName).to.equal(getTestData('PaymentMethodsCreateModel').MethodName);
            expect(response.body.Data.IsDefualt).to.equal(getTestData('PaymentMethodsCreateModel').IsDefualt);
            expect(response.body.Data.IsActive).to.equal(getTestData('PaymentMethodsCreateModel').IsActive);
            
        })
        .expect(200, done);
    });
    
    it('Search payment-methods records', function (done) {
        loadPaymentMethodsQueryString();
        agent
        .get(`/api/v1/payment-methods/search${loadPaymentMethodsQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.PaymentMethodsRecords).to.have.property('TotalCount');
            expect(response.body.Data.PaymentMethodsRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.PaymentMethodsRecords).to.have.property('PageIndex');
            expect(response.body.Data.PaymentMethodsRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.PaymentMethodsRecords).to.have.property('Order');
            expect(response.body.Data.PaymentMethodsRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.PaymentMethodsRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.PaymentMethodsRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update payment-methods', function (done) {
        loadPaymentMethodsUpdateModel();
        const updateModel = getTestData('PaymentMethodsUpdateModel');
        agent
        .put(`/api/v1/payment-methods/${getTestData('PAYMENT_METHODS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('MethodType');
            expect(response.body.Data).to.have.property('MethodName');
            expect(response.body.Data).to.have.property('IsDefualt');
            expect(response.body.Data).to.have.property('IsActive');
            
            expect(response.body.Data.UserId).to.equal(getTestData('PaymentMethodsUpdateModel').UserId);
            expect(response.body.Data.MethodType).to.equal(getTestData('PaymentMethodsUpdateModel').MethodType);
            expect(response.body.Data.MethodName).to.equal(getTestData('PaymentMethodsUpdateModel').MethodName);
            expect(response.body.Data.IsDefualt).to.equal(getTestData('PaymentMethodsUpdateModel').IsDefualt);
            expect(response.body.Data.IsActive).to.equal(getTestData('PaymentMethodsUpdateModel').IsActive);
            
        })
        .expect(200, done);
    });
    
    it('Delete payment-methods', function (done) {
        agent
        .delete(`/api/v1/payment-methods/${getTestData('PAYMENT_METHODS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create payment-methods again', function (done) {
        loadPaymentMethodsCreateModel();
        const createModel = getTestData('PaymentMethodsCreateModel');
        agent
        .post('/api/v1/payment-methods')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'PAYMENT_METHODS_ID');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('MethodType');
            expect(response.body.Data).to.have.property('MethodName');
            expect(response.body.Data).to.have.property('IsDefualt');
            expect(response.body.Data).to.have.property('IsActive');
            
            expect(response.body.Data.UserId).to.equal(getTestData('PaymentMethodsCreateModel').UserId);
            expect(response.body.Data.MethodType).to.equal(getTestData('PaymentMethodsCreateModel').MethodType);
            expect(response.body.Data.MethodName).to.equal(getTestData('PaymentMethodsCreateModel').MethodName);
            expect(response.body.Data.IsDefualt).to.equal(getTestData('PaymentMethodsCreateModel').IsDefualt);
            expect(response.body.Data.IsActive).to.equal(getTestData('PaymentMethodsCreateModel').IsActive);
            
        })
        .expect(201, done);
    });
});

export const loadPaymentMethodsCreateModel = async () => {
    const model = {
        UserId: getTestData('USER_ID'),
        MethodType: "cash",
        MethodName: faker.person.fullName(),
        IsDefualt: faker.datatype.boolean(),
        IsActive: faker.datatype.boolean(),
        
    };
    setTestData(model, 'PaymentMethodsCreateModel');
};

export const loadPaymentMethodsUpdateModel = async () => {
    const model = {
        UserId: getTestData('USER_ID'),
        MethodType: "cash",
        MethodName: faker.person.fullName(),
        IsDefualt: faker.datatype.boolean(),
        IsActive: faker.datatype.boolean(),
        
    };
    setTestData(model, 'PaymentMethodsUpdateModel');
};

function loadPaymentMethodsQueryString() {
    const queryString = '?';
    return queryString;
}
