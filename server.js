const express = require('express')
const app = express()
const path = require('path')
const port = process.env.PORT || 3000

const appName = process.env.APP_NAME || 'unknown'
const containerPort = process.env.APP_PORT || 0

app.get(
  '/',
  (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'))
  }
)

app.listen(port, () => {
  console.log(`Server ${appName} is running on port ${port}`)
  console.log(`Docker container running on ${containerPort}`)
})