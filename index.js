import express from 'express'

const PORT = 5683

const app = express()

app.use(express.static('public'))


app.listen(PORT, ()=>{
    console.log(`Listening on port ${PORT}`)
})