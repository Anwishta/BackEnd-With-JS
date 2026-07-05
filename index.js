import express from 'express';
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send("Welcome to my Website");
})

app.get('/login', (req, res) => {
    res.send("Please enter your credentials for login")
})

app.get('/twitter', (req, res) => {
    res.send('<h1>Welcome to Tweet page</h1>')
})
app.listen(PORT, () => {
    console.log(`App is listening on port ${PORT}`)
})