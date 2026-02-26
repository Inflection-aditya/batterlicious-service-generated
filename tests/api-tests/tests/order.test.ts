import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('Order API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create orders', function (done) {
        loadOrderCreateModel();
        const createModel = getTestData('OrderCreateModel');
        agent
        .post('/api/v1/orders')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'ORDER_ID');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('DeliveryPartnerId');
            expect(response.body.Data).to.have.property('DiscountsId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('OrderNumber');
            expect(response.body.Data).to.have.property('DeliveryAddressId');
            expect(response.body.Data).to.have.property('OrderStatus');
            expect(response.body.Data).to.have.property('PaymentMethod');
            expect(response.body.Data).to.have.property('DeliveryCharges');
            expect(response.body.Data).to.have.property('TotalAmount');
            expect(response.body.Data).to.have.property('PaymentStatus');
            expect(response.body.Data).to.have.property('TaxAmount');
            expect(response.body.Data).to.have.property('DiscountAmount');
            expect(response.body.Data).to.have.property('SubTotal');
            expect(response.body.Data).to.have.property('EstimateddeliveryTime');
            expect(response.body.Data).to.have.property('ActualDeliveryTime');
            expect(response.body.Data).to.have.property('CancellationReason');
            
            expect(response.body.Data.VendorsId).to.equal(getTestData('OrderCreateModel').VendorsId);
            expect(response.body.Data.DeliveryPartnerId).to.equal(getTestData('OrderCreateModel').DeliveryPartnerId);
            expect(response.body.Data.DiscountsId).to.equal(getTestData('OrderCreateModel').DiscountsId);
            expect(response.body.Data.UserId).to.equal(getTestData('OrderCreateModel').UserId);
            expect(response.body.Data.OrderNumber).to.equal(getTestData('OrderCreateModel').OrderNumber);
            expect(response.body.Data.DeliveryAddressId).to.equal(getTestData('OrderCreateModel').DeliveryAddressId);
            expect(response.body.Data.OrderStatus).to.equal(getTestData('OrderCreateModel').OrderStatus);
            expect(response.body.Data.PaymentMethod).to.equal(getTestData('OrderCreateModel').PaymentMethod);
            expect(response.body.Data.DeliveryCharges).to.equal(getTestData('OrderCreateModel').DeliveryCharges);
            expect(response.body.Data.TotalAmount).to.equal(getTestData('OrderCreateModel').TotalAmount);
            expect(response.body.Data.PaymentStatus).to.equal(getTestData('OrderCreateModel').PaymentStatus);
            expect(response.body.Data.TaxAmount).to.equal(getTestData('OrderCreateModel').TaxAmount);
            expect(response.body.Data.DiscountAmount).to.equal(getTestData('OrderCreateModel').DiscountAmount);
            expect(response.body.Data.SubTotal).to.equal(getTestData('OrderCreateModel').SubTotal);
            expect(response.body.Data.EstimateddeliveryTime).to.equal(getTestData('OrderCreateModel').EstimateddeliveryTime);
            expect(response.body.Data.ActualDeliveryTime).to.equal(getTestData('OrderCreateModel').ActualDeliveryTime);
            expect(response.body.Data.CancellationReason).to.equal(getTestData('OrderCreateModel').CancellationReason);
            
        })
        .expect(201, done);
    });
    
    it('Get orders by id', function (done) {
        agent
        .get(`/api/v1/orders/${getTestData('ORDER_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('DeliveryPartnerId');
            expect(response.body.Data).to.have.property('DiscountsId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('OrderNumber');
            expect(response.body.Data).to.have.property('DeliveryAddressId');
            expect(response.body.Data).to.have.property('OrderStatus');
            expect(response.body.Data).to.have.property('PaymentMethod');
            expect(response.body.Data).to.have.property('DeliveryCharges');
            expect(response.body.Data).to.have.property('TotalAmount');
            expect(response.body.Data).to.have.property('PaymentStatus');
            expect(response.body.Data).to.have.property('TaxAmount');
            expect(response.body.Data).to.have.property('DiscountAmount');
            expect(response.body.Data).to.have.property('SubTotal');
            expect(response.body.Data).to.have.property('EstimateddeliveryTime');
            expect(response.body.Data).to.have.property('ActualDeliveryTime');
            expect(response.body.Data).to.have.property('CancellationReason');
            
            expect(response.body.Data.VendorsId).to.equal(getTestData('OrderCreateModel').VendorsId);
            expect(response.body.Data.DeliveryPartnerId).to.equal(getTestData('OrderCreateModel').DeliveryPartnerId);
            expect(response.body.Data.DiscountsId).to.equal(getTestData('OrderCreateModel').DiscountsId);
            expect(response.body.Data.UserId).to.equal(getTestData('OrderCreateModel').UserId);
            expect(response.body.Data.OrderNumber).to.equal(getTestData('OrderCreateModel').OrderNumber);
            expect(response.body.Data.DeliveryAddressId).to.equal(getTestData('OrderCreateModel').DeliveryAddressId);
            expect(response.body.Data.OrderStatus).to.equal(getTestData('OrderCreateModel').OrderStatus);
            expect(response.body.Data.PaymentMethod).to.equal(getTestData('OrderCreateModel').PaymentMethod);
            expect(response.body.Data.DeliveryCharges).to.equal(getTestData('OrderCreateModel').DeliveryCharges);
            expect(response.body.Data.TotalAmount).to.equal(getTestData('OrderCreateModel').TotalAmount);
            expect(response.body.Data.PaymentStatus).to.equal(getTestData('OrderCreateModel').PaymentStatus);
            expect(response.body.Data.TaxAmount).to.equal(getTestData('OrderCreateModel').TaxAmount);
            expect(response.body.Data.DiscountAmount).to.equal(getTestData('OrderCreateModel').DiscountAmount);
            expect(response.body.Data.SubTotal).to.equal(getTestData('OrderCreateModel').SubTotal);
            expect(response.body.Data.EstimateddeliveryTime).to.equal(getTestData('OrderCreateModel').EstimateddeliveryTime);
            expect(response.body.Data.ActualDeliveryTime).to.equal(getTestData('OrderCreateModel').ActualDeliveryTime);
            expect(response.body.Data.CancellationReason).to.equal(getTestData('OrderCreateModel').CancellationReason);
            
        })
        .expect(200, done);
    });
    
    it('Search orders records', function (done) {
        loadOrderQueryString();
        agent
        .get(`/api/v1/orders/search${loadOrderQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.OrderRecords).to.have.property('TotalCount');
            expect(response.body.Data.OrderRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.OrderRecords).to.have.property('PageIndex');
            expect(response.body.Data.OrderRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.OrderRecords).to.have.property('Order');
            expect(response.body.Data.OrderRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.OrderRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.OrderRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update orders', function (done) {
        loadOrderUpdateModel();
        const updateModel = getTestData('OrderUpdateModel');
        agent
        .put(`/api/v1/orders/${getTestData('ORDER_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('DeliveryPartnerId');
            expect(response.body.Data).to.have.property('DiscountsId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('OrderNumber');
            expect(response.body.Data).to.have.property('DeliveryAddressId');
            expect(response.body.Data).to.have.property('OrderStatus');
            expect(response.body.Data).to.have.property('PaymentMethod');
            expect(response.body.Data).to.have.property('DeliveryCharges');
            expect(response.body.Data).to.have.property('TotalAmount');
            expect(response.body.Data).to.have.property('PaymentStatus');
            expect(response.body.Data).to.have.property('TaxAmount');
            expect(response.body.Data).to.have.property('DiscountAmount');
            expect(response.body.Data).to.have.property('SubTotal');
            expect(response.body.Data).to.have.property('EstimateddeliveryTime');
            expect(response.body.Data).to.have.property('ActualDeliveryTime');
            expect(response.body.Data).to.have.property('CancellationReason');
            
            expect(response.body.Data.VendorsId).to.equal(getTestData('OrderUpdateModel').VendorsId);
            expect(response.body.Data.DeliveryPartnerId).to.equal(getTestData('OrderUpdateModel').DeliveryPartnerId);
            expect(response.body.Data.DiscountsId).to.equal(getTestData('OrderUpdateModel').DiscountsId);
            expect(response.body.Data.UserId).to.equal(getTestData('OrderUpdateModel').UserId);
            expect(response.body.Data.OrderNumber).to.equal(getTestData('OrderUpdateModel').OrderNumber);
            expect(response.body.Data.DeliveryAddressId).to.equal(getTestData('OrderUpdateModel').DeliveryAddressId);
            expect(response.body.Data.OrderStatus).to.equal(getTestData('OrderUpdateModel').OrderStatus);
            expect(response.body.Data.PaymentMethod).to.equal(getTestData('OrderUpdateModel').PaymentMethod);
            expect(response.body.Data.DeliveryCharges).to.equal(getTestData('OrderUpdateModel').DeliveryCharges);
            expect(response.body.Data.TotalAmount).to.equal(getTestData('OrderUpdateModel').TotalAmount);
            expect(response.body.Data.PaymentStatus).to.equal(getTestData('OrderUpdateModel').PaymentStatus);
            expect(response.body.Data.TaxAmount).to.equal(getTestData('OrderUpdateModel').TaxAmount);
            expect(response.body.Data.DiscountAmount).to.equal(getTestData('OrderUpdateModel').DiscountAmount);
            expect(response.body.Data.SubTotal).to.equal(getTestData('OrderUpdateModel').SubTotal);
            expect(response.body.Data.EstimateddeliveryTime).to.equal(getTestData('OrderUpdateModel').EstimateddeliveryTime);
            expect(response.body.Data.ActualDeliveryTime).to.equal(getTestData('OrderUpdateModel').ActualDeliveryTime);
            expect(response.body.Data.CancellationReason).to.equal(getTestData('OrderUpdateModel').CancellationReason);
            
        })
        .expect(200, done);
    });
    
    it('Delete orders', function (done) {
        agent
        .delete(`/api/v1/orders/${getTestData('ORDER_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create orders again', function (done) {
        loadOrderCreateModel();
        const createModel = getTestData('OrderCreateModel');
        agent
        .post('/api/v1/orders')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'ORDER_ID');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('DeliveryPartnerId');
            expect(response.body.Data).to.have.property('DiscountsId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('OrderNumber');
            expect(response.body.Data).to.have.property('DeliveryAddressId');
            expect(response.body.Data).to.have.property('OrderStatus');
            expect(response.body.Data).to.have.property('PaymentMethod');
            expect(response.body.Data).to.have.property('DeliveryCharges');
            expect(response.body.Data).to.have.property('TotalAmount');
            expect(response.body.Data).to.have.property('PaymentStatus');
            expect(response.body.Data).to.have.property('TaxAmount');
            expect(response.body.Data).to.have.property('DiscountAmount');
            expect(response.body.Data).to.have.property('SubTotal');
            expect(response.body.Data).to.have.property('EstimateddeliveryTime');
            expect(response.body.Data).to.have.property('ActualDeliveryTime');
            expect(response.body.Data).to.have.property('CancellationReason');
            
            expect(response.body.Data.VendorsId).to.equal(getTestData('OrderCreateModel').VendorsId);
            expect(response.body.Data.DeliveryPartnerId).to.equal(getTestData('OrderCreateModel').DeliveryPartnerId);
            expect(response.body.Data.DiscountsId).to.equal(getTestData('OrderCreateModel').DiscountsId);
            expect(response.body.Data.UserId).to.equal(getTestData('OrderCreateModel').UserId);
            expect(response.body.Data.OrderNumber).to.equal(getTestData('OrderCreateModel').OrderNumber);
            expect(response.body.Data.DeliveryAddressId).to.equal(getTestData('OrderCreateModel').DeliveryAddressId);
            expect(response.body.Data.OrderStatus).to.equal(getTestData('OrderCreateModel').OrderStatus);
            expect(response.body.Data.PaymentMethod).to.equal(getTestData('OrderCreateModel').PaymentMethod);
            expect(response.body.Data.DeliveryCharges).to.equal(getTestData('OrderCreateModel').DeliveryCharges);
            expect(response.body.Data.TotalAmount).to.equal(getTestData('OrderCreateModel').TotalAmount);
            expect(response.body.Data.PaymentStatus).to.equal(getTestData('OrderCreateModel').PaymentStatus);
            expect(response.body.Data.TaxAmount).to.equal(getTestData('OrderCreateModel').TaxAmount);
            expect(response.body.Data.DiscountAmount).to.equal(getTestData('OrderCreateModel').DiscountAmount);
            expect(response.body.Data.SubTotal).to.equal(getTestData('OrderCreateModel').SubTotal);
            expect(response.body.Data.EstimateddeliveryTime).to.equal(getTestData('OrderCreateModel').EstimateddeliveryTime);
            expect(response.body.Data.ActualDeliveryTime).to.equal(getTestData('OrderCreateModel').ActualDeliveryTime);
            expect(response.body.Data.CancellationReason).to.equal(getTestData('OrderCreateModel').CancellationReason);
            
        })
        .expect(201, done);
    });
});

export const loadOrderCreateModel = async () => {
    const model = {
        VendorsId: getTestData("VENDORS_ID"),
        DeliveryPartnerId: getTestData("DELIVERY_PARTNER_ID"),
        DiscountsId: getTestData("DISCOUNTS_ID"),
        UserId: getTestData('USER_ID'),
        OrderNumber: faker.lorem.sentence(3),
        DeliveryAddressId: getTestData('DELIVERY_ADDRESS_ID'),
        OrderStatus: "Packed",
        PaymentMethod: "upi",
        DeliveryCharges: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        TotalAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        PaymentStatus: "paid",
        TaxAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        DiscountAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        SubTotal: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        EstimateddeliveryTime: faker.date.past().toISOString(),
        ActualDeliveryTime: faker.date.past().toISOString(),
        CancellationReason: faker.lorem.sentence(3),
        
    };
    setTestData(model, 'OrderCreateModel');
};

export const loadOrderUpdateModel = async () => {
    const model = {
        VendorsId: getTestData("VENDORS_ID"),
        DeliveryPartnerId: getTestData("DELIVERY_PARTNER_ID"),
        DiscountsId: getTestData("DISCOUNTS_ID"),
        UserId: getTestData('USER_ID'),
        OrderNumber: faker.lorem.sentence(3),
        DeliveryAddressId: getTestData('DELIVERY_ADDRESS_ID'),
        OrderStatus: "Packed",
        PaymentMethod: "upi",
        DeliveryCharges: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        TotalAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        PaymentStatus: "paid",
        TaxAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        DiscountAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        SubTotal: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        EstimateddeliveryTime: faker.date.past().toISOString(),
        ActualDeliveryTime: faker.date.past().toISOString(),
        CancellationReason: faker.lorem.sentence(3),
        
    };
    setTestData(model, 'OrderUpdateModel');
};

function loadOrderQueryString() {
    const queryString = '?';
    return queryString;
}
