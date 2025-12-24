const express  = require('express')
const app = express()
const PORT = 8383

let data = ["john"]


//Middleware
app.use(express.json()) // to parse json body protective layout ebfor it hits the endpoints


//HTTP verbs - method && routes - endpoint
//website endpoints sends back html


app.get('/',(req,res) => {
    //endpoint number 1
    //console.log('Yay first endpoint',req.method)
    //res.sendStatus(200) // Status codes
    //res.send('<h1>Hello from Express js</h1><input/>') //express js framework

    res.send(`
        <body style="background-color: lightblue;color: white;">
        <h1> DATA: </h1>
            <p>${JSON.stringify(data)}</p>
            <a href="/dashboard">Go to Dashboard</a>
        </body>
        <script>console.log('This is my script')</script>
    `)
})

app.get('/dashboard',(req,res) => {
    //endpoint number 2
    //console.log('Yay dashbord endpoint')
    res.send(`
        <body>
        <h1>Dashboard</h1>
        <a href="/">Go to Home</a>
        </body>
     `) //express js framework
    
})

// CRUD operations - create -post , read - get, update - put/patch , delete - delete

// API endpoints


app.get('/api/data',(req,res) => {
    console.log('API endpoint')
    res.sendStatus(200).send(data)
})

app.post('/api/data',(req,res) => {
    //wants to create a user //ex:signup
    const newEntry = req.body
    console.log(newEntry)
    data.push(newEntry.name)
    res.sendStatus(201) // created
})

app.delete('api/data',(req,res) => {
    data.pop()
    console.log('Deleted an entry')
    res.sendStatus(203)
})

app.listen(PORT,() => {
    console.log(`Server is running on: ${PORT}`)
})