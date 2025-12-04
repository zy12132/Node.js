import express from 'express';
const router = express.Router()

// 挂载路由
router.post('/login', (req, res) => {
  const { username, password } = req.body
  console.log(username, password)
  if (username === 'admin' && password === '123') {
    res.send({
      code: 200,
      data: { token: '123456', name: 'Admin' },
      message: '登录成功',
    })
    // 需要return，否则会继续执行后面的代码
    return
  }
  res.send({
    code: 400,
    message: '账号密码错误',
  })
})


export default router
