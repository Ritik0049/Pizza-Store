const express = require('express');
const pizza = require('./routes/items.js');

const app = express();
const PORT = 5000;

app.use("/items", pizza);

app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`);
})