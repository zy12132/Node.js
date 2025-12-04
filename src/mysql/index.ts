import express from "express";
import cors from "cors";

import asideDataRouter from "./router/asideData";
import loginRouter from "./router/login";
import userMsgRouter from "./router/employeeList";

const app = express();
const PORT = 3000;

app.use(express.json());

// 跨域配置
app.use(cors());

// 侧边栏数据路由
app.use(asideDataRouter);
// 登录路由
app.use(loginRouter);
// 用户信息路由
app.use(userMsgRouter);

// 监听端口，启动服务
app.listen(PORT, () => {
  console.log(`✅ 服务已启动，访问地址：http://localhost:${PORT}`);
});
