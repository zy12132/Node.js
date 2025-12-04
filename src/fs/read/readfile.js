"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs = require("fs");
fs.readFile('../fils.txt', 'utf8', function (err, data) {
    if (err) {
        console.error('读取文件时出错:', err);
        return;
    }
    /**
     * data是Buffer类型,二进制数据(输出:文件内容: <Buffer 4e 6f 20 64 65 73 2e>)
     * 解决:
     * 1. toString()转换为字符串
     * 2. 使用utf8编码读取文件 （fs.readFile('./fils.txt', 'utf8', (err, data) => {）
     */
    console.log('文件内容:', data);
});
