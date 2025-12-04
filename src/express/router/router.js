const express = require('express')
const router = express.Router()
// 定义路由
router.get('/', (req, res) => {
  res.send('hello express router')
})

module.exports = router
