const express = require('express')
const app = express()
const port = 3000

app.use(express.static('public'))

app.get('/', (req, res) => {
    res.send('hello world')
})

app.get('/:slug', (req, res) => {
    res.send(`This is the slug, \n name: ${req.params.slug}`)
    console.log(req.params); 
    console.log(req.query);
})
app.get('/:slug/:slug2', (req, res) => {
    res.send(`This is the slug, \n first name: ${req.params.slug} and second name: ${req.params.slug2}`)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
