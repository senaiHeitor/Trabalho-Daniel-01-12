const bankService = require('./bankService');


describe('bankService.transfer - Testes unitários', () => {
    beforeEach(() => {
        // removemos do cache e requeremos de novo para resetar o estado
        delete require.cache[require.resolve('./bankService')];
        this.bankService = require('./bankService');
    });

    test('Caminho feliz: transfere 100 de Alice(1) para Bob(2)', () => {
        // transferência simples e validação dos saldos
        const result = this.bankService.transfer(1, 2, 100);
        expect(result.success).toBe(true);
        expect(result.newSenderBalance).toBe(900);
        // Verificar saldo do recebedor
        const receiverBalance = this.bankService.getBalance(2);
        expect(receiverBalance).toBe(600);
    });

    test('Saldo insuficiente: tentar transferir mais do que possui deve lançar erro', () => {
        // Alice tem 1000; vamos tentar transferir 2000 e esperar falha
        expect(() => {
            this.bankService.transfer(1, 2, 2000);
        }).toThrow();
    });

    test('Boundary: transferir valor zero deve lançar erro', () => {
        // nao pode transferir zero
        expect(() => {
            this.bankService.transfer(1, 2, 0);
        }).toThrow();
    });

    test('Boundary: transferir valor negativo deve lançar erro', () => {
        // nao pode trasnferir valor negativo
        expect(() => {
            this.bankService.transfer(1, 2, -50);
        }).toThrow();
    });

    test('Teste de entrada: usuário inexistente deve lançar erro', () => {
        // quem envia nao existe
        expect(() => {
            this.bankService.transfer(999, 2, 50);
        }).toThrow('Usuário não encontrado');

        // quem recebe nao existe
        expect(() => {
            this.bankService.transfer(1, 999, 50);
        }).toThrow('Usuário não encontrado');
    });
});
