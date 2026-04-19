const express = require('express');
const app = express();
app.use(express.json());

const facts = {
    1: '1 é o primeiro número natural.',
    2: '2 é o único número par que é primo.',
    3: 'Um triângulo tem 3 lados.',
    7: '7 é o número primo mais sorteado em loterias.',
    13: '13 é considerado número de azar em muitas culturas.',
    42: '42 é a resposta para tudo, segundo o Guia do Mochileiro.',
    100: '100 é o número perfeito.',
    365: 'Um ano tem 365 dias.'
};

app.get('/api/facts/:number', (req, res) => {
    const num = parseInt(req.params.number);
    const fact = facts[num];
    if (!fact) return res.json({ number: num, fact: `${num} é um número interesante!` });
    res.json({ number: num, fact });
});

app.get('/api/facts/random', (req, res) => {
    const keys = Object.keys(facts);
    const random = keys[Math.floor(Math.random() * keys.length)];
    res.json({ number: parseInt(random), fact: facts[random] });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Number Facts API on port ${PORT}`));
module.exports = app;