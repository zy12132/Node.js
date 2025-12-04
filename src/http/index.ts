import * as http from 'http'

// 创建web服务器实例
const server = http.createServer()

// 为服务器绑定request事件，监听客户端的请求
server.on('request', (req, res) => {
    /** req: 请求对象 
     * req.url 客户端请求的url地址
     * req.method 客户端请求的方法
     */
    const str = `您请求的url地址是${req.url},您请求的方法是${req.method}`
    
    /** res: 响应对象
     * res.end() 向客户端响应数据
     * res.setHeader() 设置响应头
     */
    // 设置响应头，解决中文乱码问题
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.end(str)
})

server.listen(8080, () => {
    console.log('服务启动成功')
})