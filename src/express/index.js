var express = require("express");
var path = require("path");
// 创建web服务器实例
var app = express();
app.get("/", function (req, res) {
    /** 查询参数
     * req.query 默认是一个空对象
     * 客户端使用 ?name=张三&age=18 发送到服务器的数据，会被自动解析并挂载到 req.query 对象上
     * 可以通过 req.query 访问
     * 例如：req.query.name 可以获取到 张三
     */
    console.log(req.query);
    // 向客户端发送json对象
    res.send({ name: "张三", age: 18 });
});
app.post("/:id", function (req, res) {
    /** 动态参数
     * req.params 默认是一个空对象
     * 客户端使用 /123 发送到服务器的数据，会被自动解析并挂载到 req.params 对象上
     * 可以通过 req.params 访问
     * 例如：req.params.id 可以获取到 123
     */
    console.log(req.params);
    // 向客户端发送文本内容
    res.send("hello express post");
});
app.use(express.static(path.join(__dirname, "public")));
// 启动web服务器
app.listen(8080, function () {
    console.log("express server running at http://127.0.0.1:8080");
});
