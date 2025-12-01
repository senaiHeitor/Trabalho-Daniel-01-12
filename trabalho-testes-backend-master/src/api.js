const express = require('express');
const bankService = require('./bankService');
const app = express();

app.use(express.json());

// Transferência entre contas
app.post('/transfer', (req, res) => {
    try {
        const { senderId, receiverId, amount } = req.body;
        
        // Checa se tem os dados
        if(!senderId || !receiverId || !amount) {
            return res.status(400).json({ error: "Dados incompletos" });
        }

        // Vai para o sistema bancario
        const result = bankService.transfer(senderId, receiverId, amount);
        // OK, 200 com o json de resultado
        res.status(200).json(result);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = app;