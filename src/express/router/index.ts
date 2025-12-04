import express from "express";

const app = express();
const router = require("./router");
// 挂载路由模块
app.use(router);
// 启动web服务器
app.listen(8080, () => {
  console.log("express server running at http://127.0.0.1:8080");
});
