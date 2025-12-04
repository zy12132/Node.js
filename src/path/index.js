"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var path = require("path");
var fpath = '/a/b/c/index.html';
// extname: 获得文件扩展名
var extName = path.extname(fpath);
console.log(extName);
// basename: 获得文件名
var baseName = path.basename(fpath);
var baseNameNoExt = path.basename(fpath, extName);
console.log(baseName);
console.log(baseNameNoExt);
// dirname: 获得文件目录名
var dirName = path.dirname(fpath);
console.log(dirName);
