const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('hi my name is zammad hassan and i am learning node js from code with harry')
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
