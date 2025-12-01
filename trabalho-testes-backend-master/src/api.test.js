const request = require('supertest');

const app = require('./api');
const bankServicePath = require.resolve('./bankService');

describe('API /transfer - Testes de integração', () => {
    beforeEach(() => {
        // reseta o módulo para limpar
        delete require.cache[bankServicePath];
        delete require.cache[require.resolve('./api')];
    });

    test('POST /transfer retorna 200 em caso de sucesso', async () => {
        const appFresh = require('./api');
        const res = await request(appFresh)
            .post('/transfer')
            .send({ senderId: 1, receiverId: 2, amount: 100 });

        // esperamos 200 e o o saldo
        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.newSenderBalance).toBe(900);
    });

    test('POST /transfer retorna 400 se faltar campo amount', async () => {
        const appFresh = require('./api');
        const res = await request(appFresh)
            .post('/transfer')
            .send({ senderId: 1, receiverId: 2 });

        // sem o amount retorna 400
        expect(res.status).toBe(400);
        expect(res.body.error).toBe('Dados incompletos');
    });

    test('POST /transfer retorna erro se usuário não existir', async () => {
        const appFresh = require('./api');
        const res = await request(appFresh)
            .post('/transfer')
            .send({ senderId: 999, receiverId: 2, amount: 50 });

        // usuario nao existe e gera o erro
        expect(res.status).toBe(500);
        expect(res.body.error).toBe('Usuário não encontrado');
    });
});
