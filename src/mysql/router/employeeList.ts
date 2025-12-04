import express from "express";
const router = express.Router();
import db from "../hooks/pool";

const getEmployeeList = () => {
  return new Promise((resolve, reject) => {
    db.query("select * from employee_info", (err, results) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(results);
    });
  });
};
// 挂载路由
router.get("/employees", async (req, res) => {
  try {
    const list = await getEmployeeList();
    res.send({
      code: 200,
      data: list,
      message: "获取员工列表成功",
    });
  } catch (error) {
    res.send({
      code: 500,
      message: `获取员工列表失败：${error.message}`,
    });
  }
});

export default router;
