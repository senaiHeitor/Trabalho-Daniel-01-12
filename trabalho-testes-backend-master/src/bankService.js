// Simulação de Banco de Dados em Memória
const users = [
    { id: 1, name: 'Alice', balance: 1000 },
    { id: 2, name: 'Bob', balance: 500 }
];

const bankService = {
    getBalance: (userId) => {
        // procura o usuário e retorna o saldo 
        const user = users.find(u => u.id === userId);
        return user ? user.balance : null;
    },

    transfer: (senderId, receiverId, amount) => {
        const sender = users.find(u => u.id === senderId);
        const receiver = users.find(u => u.id === receiverId);

        if (!sender || !receiver) {
            // Usuario que vai receber ou enviar nao existe
            throw new Error("Usuário não encontrado");
        }

        // Validar entrada
        if (typeof amount !== 'number' || Number.isNaN(amount)) {
            // amount deve ser numero valido
            throw new Error('Valor inválido');
        }

        if (amount <= 0) {
            // não aceita transferecia menor ou igual a zero
            throw new Error('Valor da transferência deve ser maior que zero');
        }

        if (sender.balance < amount) {
            // checagem de saldo suficiente
            throw new Error('Saldo insuficiente');
        }

        // debita do remetente e credita no destinatário
        sender.balance -= amount;
        receiver.balance += amount;

        return {
            success: true,
            newSenderBalance: sender.balance,
            message: "Transferência realizada"
        };
    }
};

module.exports = bankService;