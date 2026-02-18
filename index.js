const express = require ('express')

const cors = require('cors')

const bodyParser = require('body-parser')

//import route
const router = require('./routes')

const app = express();

//gunakan cors
app.use(cors())

//gunaka body parser
app.use(bodyParser.urlencoded({ extend: false}))

//parser untuk data jason
app.use(bodyParser.json())

const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello World')
})

app.use

//start server
app.listen(port, () => {
    console.log(`Server start on port ${port}`);
})