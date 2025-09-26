const express = require('express');
const router = express.Router();

// Route /name that renders your name Rasaq Ajisegiri
router.get('/name', (req, res) => {
  res.send('Rasaq Ajisegiri');
});

// Route /greeting that renders my name Rasaq Ajisegiri and my student number n01696145
router.get('/greeting', (req, res) => {
  res.send('Rasaq Ajisegiri n01696145');
});

// Route /add that accepts x and y as get params and returns result
router.get('/add', (req, res) => {
  const x = parseFloat(req.query.x);
  const y = parseFloat(req.query.y);
  if (isNaN(x) || isNaN(y)) {
    return res.status(400).send('<h1>Error: Invalid numbers</h1>');
  }
  const result = x + y;
  res.send(`<h1>Result: ${result}</h1>`);
});

// Route /calculate that accept a, b, and operation to perform (+, -, *, /, **)
router.get('/calculate', (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);
  const operation = req.query.operation;
  if (isNaN(a) || isNaN(b)) {
    return res.status(400).send('<h1>Error: Invalid numbers</h1>');
  }
  let result;
  switch (operation) {
    case '+':
      result = a + b;
      break;
    case '-':
      result = a - b;
      break;
    case '*':
      result = a * b;
      break;
    case '/':
      if (b === 0) {
        return res.status(400).send('<h1>Error: Division by zero</h1>');
      }
      result = a / b;
      break;
    case '**':
      result = Math.pow(a, b);
      break;
    default:
      return res.status(400).send('<h1>Error: Invalid operation</h1>');
  }
  res.send(`<h1>Result: ${result}</h1>`);
});

module.exports = router;
