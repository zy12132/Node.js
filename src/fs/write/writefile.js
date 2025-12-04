"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs = require("fs");
var path = require("path");
// fs.writeFile(file,data[,options],callback) 
// file: 要写入的文件路径或文件描述符
// data: 要写入文件的数据
// options: 可选参数，以什么格式写入文件内容 默认utf8
// callback: 写入完成后的回调函数，用于处理错误或成功写入
var data = 'hello world';
var filePath = path.join(__dirname, '../fils.txt');
fs.writeFile(filePath, data, function (err) {
    if (err) {
        console.error('写入文件时出错:', err);
        return;
    }
    console.log('文件写入成功');
});
