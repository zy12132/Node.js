import express from "express";
const router = express.Router();
import db from "../hooks/pool";

const getMenuList = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM SYS_MENU", (err, results) => {
      if (err) {
        console.error("查询菜单列表失败:", err);
        reject(err);
        return;
      }
      resolve(results);
    });
  });
};

// 路由处理函数改为async
router.get("/asideData", async (req, res) => {
  try {
    const menuList = await getMenuList();
    res.send({
      code: 200,
      data: menuList,
      message: "获取菜单列表成功",
    });
  } catch (error) {
    res.send({
      code: 500,
      message: `获取菜单列表失败：${error.message}`,
    });
  }
});

export default router;
