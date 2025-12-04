import * as path from 'path'

const fpath = '/a/b/c/index.html'

// extname: 获得文件扩展名
const extName = path.extname(fpath)  // .html

// basename: 获得文件名
const baseName = path.basename(fpath)  // index.html
const baseNameNoExt = path.basename(fpath, extName)  // index

// dirname: 获得文件目录名
const dirName = path.dirname(fpath)  // /a/b/c