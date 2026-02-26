import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('WalletTransactions API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create wallet-transactions', function (done) {
        loadWalletTransactionsCreateModel();
        const createModel = getTestData('WalletTransactionsCreateModel');
        agent
        .post('/api/v1/wallet-transactions')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'WALLET_TRANSACTIONS_ID');
            expect(response.body.Data).to.have.property('UserWalletsId');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('TransactionType');
            expect(response.body.Data).to.have.property('Amount');
            expect(response.body.Data).to.have.property('Description');
            expect(response.body.Data).to.have.property('ReferenceOrderId');
            expect(response.body.Data).to.have.property('PaymentMethod');
            expect(response.body.Data).to.have.property('TransactionStatus');
            
            expect(response.body.Data.UserWalletsId).to.equal(getTestData('WalletTransactionsCreateModel').UserWalletsId);
            expect(response.body.Data.OrderId).to.equal(getTestData('WalletTransactionsCreateModel').OrderId);
            expect(response.body.Data.TransactionType).to.equal(getTestData('WalletTransactionsCreateModel').TransactionType);
            expect(response.body.Data.Amount).to.equal(getTestData('WalletTransactionsCreateModel').Amount);
            expect(response.body.Data.Description).to.equal(getTestData('WalletTransactionsCreateModel').Description);
            expect(response.body.Data.ReferenceOrderId).to.equal(getTestData('WalletTransactionsCreateModel').ReferenceOrderId);
            expect(response.body.Data.PaymentMethod).to.equal(getTestData('WalletTransactionsCreateModel').PaymentMethod);
            expect(response.body.Data.TransactionStatus).to.equal(getTestData('WalletTransactionsCreateModel').TransactionStatus);
            
        })
        .expect(201, done);
    });
    
    it('Get wallet-transactions by id', function (done) {
        agent
        .get(`/api/v1/wallet-transactions/${getTestData('WALLET_TRANSACTIONS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UserWalletsId');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('TransactionType');
            expect(response.body.Data).to.have.property('Amount');
            expect(response.body.Data).to.have.property('Description');
            expect(response.body.Data).to.have.property('ReferenceOrderId');
            expect(response.body.Data).to.have.property('PaymentMethod');
            expect(response.body.Data).to.have.property('TransactionStatus');
            
            expect(response.body.Data.UserWalletsId).to.equal(getTestData('WalletTransactionsCreateModel').UserWalletsId);
            expect(response.body.Data.OrderId).to.equal(getTestData('WalletTransactionsCreateModel').OrderId);
            expect(response.body.Data.TransactionType).to.equal(getTestData('WalletTransactionsCreateModel').TransactionType);
            expect(response.body.Data.Amount).to.equal(getTestData('WalletTransactionsCreateModel').Amount);
            expect(response.body.Data.Description).to.equal(getTestData('WalletTransactionsCreateModel').Description);
            expect(response.body.Data.ReferenceOrderId).to.equal(getTestData('WalletTransactionsCreateModel').ReferenceOrderId);
            expect(response.body.Data.PaymentMethod).to.equal(getTestData('WalletTransactionsCreateModel').PaymentMethod);
            expect(response.body.Data.TransactionStatus).to.equal(getTestData('WalletTransactionsCreateModel').TransactionStatus);
            
        })
        .expect(200, done);
    });
    
    it('Search wallet-transactions records', function (done) {
        loadWalletTransactionsQueryString();
        agent
        .get(`/api/v1/wallet-transactions/search${loadWalletTransactionsQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.WalletTransactionsRecords).to.have.property('TotalCount');
            expect(response.body.Data.WalletTransactionsRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.WalletTransactionsRecords).to.have.property('PageIndex');
            expect(response.body.Data.WalletTransactionsRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.WalletTransactionsRecords).to.have.property('Order');
            expect(response.body.Data.WalletTransactionsRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.WalletTransactionsRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.WalletTransactionsRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update wallet-transactions', function (done) {
        loadWalletTransactionsUpdateModel();
        const updateModel = getTestData('WalletTransactionsUpdateModel');
        agent
        .put(`/api/v1/wallet-transactions/${getTestData('WALLET_TRANSACTIONS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UserWalletsId');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('TransactionType');
            expect(response.body.Data).to.have.property('Amount');
            expect(response.body.Data).to.have.property('Description');
            expect(response.body.Data).to.have.property('ReferenceOrderId');
            expect(response.body.Data).to.have.property('PaymentMethod');
            expect(response.body.Data).to.have.property('TransactionStatus');
            
            expect(response.body.Data.UserWalletsId).to.equal(getTestData('WalletTransactionsUpdateModel').UserWalletsId);
            expect(response.body.Data.OrderId).to.equal(getTestData('WalletTransactionsUpdateModel').OrderId);
            expect(response.body.Data.TransactionType).to.equal(getTestData('WalletTransactionsUpdateModel').TransactionType);
            expect(response.body.Data.Amount).to.equal(getTestData('WalletTransactionsUpdateModel').Amount);
            expect(response.body.Data.Description).to.equal(getTestData('WalletTransactionsUpdateModel').Description);
            expect(response.body.Data.ReferenceOrderId).to.equal(getTestData('WalletTransactionsUpdateModel').ReferenceOrderId);
            expect(response.body.Data.PaymentMethod).to.equal(getTestData('WalletTransactionsUpdateModel').PaymentMethod);
            expect(response.body.Data.TransactionStatus).to.equal(getTestData('WalletTransactionsUpdateModel').TransactionStatus);
            
        })
        .expect(200, done);
    });
    
    it('Delete wallet-transactions', function (done) {
        agent
        .delete(`/api/v1/wallet-transactions/${getTestData('WALLET_TRANSACTIONS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create wallet-transactions again', function (done) {
        loadWalletTransactionsCreateModel();
        const createModel = getTestData('WalletTransactionsCreateModel');
        agent
        .post('/api/v1/wallet-transactions')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'WALLET_TRANSACTIONS_ID');
            expect(response.body.Data).to.have.property('UserWalletsId');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('TransactionType');
            expect(response.body.Data).to.have.property('Amount');
            expect(response.body.Data).to.have.property('Description');
            expect(response.body.Data).to.have.property('ReferenceOrderId');
            expect(response.body.Data).to.have.property('PaymentMethod');
            expect(response.body.Data).to.have.property('TransactionStatus');
            
            expect(response.body.Data.UserWalletsId).to.equal(getTestData('WalletTransactionsCreateModel').UserWalletsId);
            expect(response.body.Data.OrderId).to.equal(getTestData('WalletTransactionsCreateModel').OrderId);
            expect(response.body.Data.TransactionType).to.equal(getTestData('WalletTransactionsCreateModel').TransactionType);
            expect(response.body.Data.Amount).to.equal(getTestData('WalletTransactionsCreateModel').Amount);
            expect(response.body.Data.Description).to.equal(getTestData('WalletTransactionsCreateModel').Description);
            expect(response.body.Data.ReferenceOrderId).to.equal(getTestData('WalletTransactionsCreateModel').ReferenceOrderId);
            expect(response.body.Data.PaymentMethod).to.equal(getTestData('WalletTransactionsCreateModel').PaymentMethod);
            expect(response.body.Data.TransactionStatus).to.equal(getTestData('WalletTransactionsCreateModel').TransactionStatus);
            
        })
        .expect(201, done);
    });
});

export const loadWalletTransactionsCreateModel = async () => {
    const model = {
        UserWalletsId: getTestData("USER_WALLETS_ID"),
        OrderId: getTestData("ORDER_ID"),
        TransactionType: "debit",
        Amount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        Description: faker.word.words({ count: { min: 1, max: 2 } }),
        ReferenceOrderId: getTestData('REFERENCE_ORDER_ID'),
        PaymentMethod: "card",
        TransactionStatus: "failed",
        
    };
    setTestData(model, 'WalletTransactionsCreateModel');
};

export const loadWalletTransactionsUpdateModel = async () => {
    const model = {
        UserWalletsId: getTestData("USER_WALLETS_ID"),
        OrderId: getTestData("ORDER_ID"),
        TransactionType: "debit",
        Amount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        Description: faker.word.words({ count: { min: 1, max: 2 } }),
        ReferenceOrderId: getTestData('REFERENCE_ORDER_ID'),
        PaymentMethod: "card",
        TransactionStatus: "failed",
        
    };
    setTestData(model, 'WalletTransactionsUpdateModel');
};

function loadWalletTransactionsQueryString() {
    const queryString = '?';
    return queryString;
}
