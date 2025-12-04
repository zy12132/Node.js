# node 学习

## 1. 前置知识

1. 浏览器中的 js 组成部分
   - js 核心语法 ：变量、数据类型、函数、this 等
   - web api - DOM - BOM - 基于 xmlHttpRequest 的 Ajax 操作 - etc
2. node 中的 js 组成部分
   - js 核心语法 ：变量、数据类型、函数、this 等
   - node api - fs 模块：文件系统模块 - http 模块：http 服务模块 - etc
3. 为什么 Js 可以操作 DOM 和 BOM
   每个浏览器都内置了 DOM 和 BOM 这样的 API 因此 浏览器中的 Js 可以调用他们
4. 为什么 Js 可以在浏览器中被执行
   - 浏览器中的 Js 引擎可以解析和执行 Js 代码

## 2. fs 模块 - 读写文件

1. 读取文件
   fs.readFile(file[,options],callback)
   file: 要读取的文件路径或文件描述符
   options: 可选参数，指定读取文件的选项，如编码、权限等
   callback: 读取完成后的回调函数，用于处理错误或成功读取
2. 写入文件
   fs.writeFile(file,data[,options],callback)
   file: 要写入的文件路径或文件描述符
   data: 要写入文件的数据
   options: 可选参数，以什么格式写入文件内容 默认 utf8
   callback: 写入完成后的回调函数，用于处理错误或成功写入
3. 动态路径拼接问题
   在使用 fs 时，如果操作路径时 './' 或 '../' 等相对路径，容易出现动态路径拼接错误问题
   原因: 代码运行时, 会指向 node 命令所在目录, 动态拼接被操作文件的完整路径
   解决: 使用 **dirname , 可以当前文件所在目录
   注意：**dirname + '../fils.txt' 这样子就是简单的拼接，而不是返回上一级目录 （**dirname../fils.txt） 就会报错
   解决： 使用 path.join 规范拼接路径（自动处理分隔符）：
   path.join(**dirname, '../fils.txt') 可以返回上一级目录

## 3. path 模块 - 路径操作

今后凡是涉及到路径拼接的操作，都要使用 path.join() 方法进行处理。不要直接使用 + 进行字符串的拼接。

1. 路径拼接
   path.join([...paths])
2. 获取路径中的扩展名
   path.extname(path)
   返回路径中的扩展名
3. 获取路径中的文件名
   path.basename(path[,ext])
4. 获取路径中的目录名
   path.dirname(path)

## 4. http 模块 - 创建 http 服务

### 1. 前置知识

- 什么是 http 模块
  - http 模块是 nodejs 中用于创建 web 服务器的模块，通过 http 模块提供的 http.createServer()方法,就能方便的把一台普通电脑，变成一台 web 服务器，从而对外提供 web 资源服务
- 什么是客户端、什么是服务器？
  - 客户端：负责消费资源
  - 服务器：负责对外提供网络资源
- IP 地址
  - IP 地址就是互联网上每台计算机的唯一地址，格式：通常用'点分十进制'表示，如：192.168.1.100,每一个都是 0-255 之间的十进制整数
- 域名和域名服务器
  - 域名：IP 地址是一串常数，不方便记忆 ，因此出现了域名 IP 地址和域名是一一对应关系。这份关系存放在一种叫做域名服务器（DNS）的电脑中。
  - 域名服务器：提供 IP 地址和域名之间转换服务的服务器

1. 引入 http 模块
   const http = require('http')
2. 创建 http 服务
   const server = http.createServer()
3. 监听请求事件
   server.on('request', (req, res) => {
   // req: 请求对象
   // res: 响应对象
   })
4. 启动服务
   server.listen(8080, () => {
   console.log('服务启动成功')
   })

## 5. 模块化

- 什么是模块化
  - 模块化是指将一个复杂的系统分解为多个模块以方便编码
- 模块化的好处
  - 方便代码的维护和管理
  - 实现按需加载
  - 提高代码的复用性
- 模块化的实现方式
  - CommonJS 模块规范
  - AMD 模块规范
  - CMD 模块规范
  - ES6 模块规范
- node.js 中模块的分类
  - 内置模块（由 node.js 官方提供的模块，fs、http、path 等,无需安装）
  - 第三方模块（由其他开发者提供的模块，需要先安装才能使用）
  - 自定义模块（由开发者自己编写的模块）
- 什么是模块作用域
  - 模块作用域是指在模块中定义的变量、函数等只能在模块内部访问，不能在模块外部访问，从而避免了全局变量的污染问题。
- 向外共享模块作用域的成员
  - 1.  module.exports 对象
    - 外界使用 const moduleExports = require('./moduleexports')引入,可以通过 moduleExports.xxx 获取到 module.exports 暴露的成员
  - 2.  exports 对象
    - 外界使用 const { xxx } = require('./moduleexports')引入,可以通过 xxx 获取到 export 暴露的成员
  - 3.  注意: 在模块中一起使用时，最终 module.exports 对象中的成员才是真正被共享的成员

## 6. npm 与包管理

- 什么是包
  - node.js 中的第三方模块又叫做包
- 什么是 npm
  - npm 是 node.js 官方提供的包管理工具，用于安装、卸载、更新、管理 node.js 模块
- 包管理的基本操作
  - 1.  初始化项目
    - npm init -y
  - 2.  安装包
    - npm install 包名
  - 3.  卸载包
    - npm uninstall 包名
  - 4.  更新包
    - npm update 包名
  - 5.  查看已安装的包
    - npm list
- 包管理的其他操作
  - 1.  全局安装包
    - npm install 包名 -g
  - 2.  查看全局安装的包
    - npm list -g
  - 3.  安装指定版本的包
    - npm install 包名@版本号
- 初次装包后多了那些文件
  - 1.  node_modules 目录
    - 存放所有已安装的包
  - 2.  package-lock.json 文件
    - 记录当前项目安装的所有包的版本号
  - 3.  package.json 文件（包管理配置文件）
    - 记录项目的依赖信息:
      - 1. 项目的(name,version,main)名称、版本号、描述等(这三个是一个规范的包必须要有的)
      - 2. 项目中用到了那些包
      - 3. 那些包是开发时期会用到的，那些包是开发和部署时期都需要用到
      - 4. 项目的脚本命令
- 开发中 一定要把 node_modules 文件夹添加到.gitignore 文件中
- 切换 npm 的下包镜像源
  - 1.  查看当前镜像源
    - npm config get registry
  - 2.  切换镜像源
    - npm config set registry=https://registry.npmmirror.com
  - 3.  检查镜像源是否切换成功
    - npm config get registry
- nrm 工具
  - 1.  安装 nrm 工具
    - npm install nrm -g
  - 2.  查看所有可用的镜像源
    - nrm ls
  - 3.  切换镜像源
    - nrm use 镜像源名称
- 包的分类
  - 项目包
    - 安装在项目的 node_modules 目录中的包
    - 又分为
      - 开发依赖包（devDependencies）npm i 包名 -D
      - 生产依赖包（dependencies）npm i 包名
  - 全局包
    - 1.  提供了-g 参数
    - 例如：npm install 包名 -g
- 开发自己的包
  - 1.  文件夹中需要
    - package.json 文件（包管理配置文件）
    - index.js 文件（包的入口文件）
    - README.md

## 7. express（快速创建 web 服务器）

对于前端程序员来说，最常见的两种服务器：

- web 网站服务器：专门对外提供 web 网页资源的服务器
- API 接口服务器：专门对外提供 API 接口的服务器

1. 托管静态资源
   - express.static()
   - 例如：app.use(express.static('public'))
   - 可以通过http://127.0.0.1:8080/index.html访问到public目录下的index.html文件
2. nodemon 工具
   - 什么是 nodemon 工具
     - nodemon 是一个基于 node.js 开发的工具，用于监听项目中的文件变化，自动重启项目
   - 1. 安装 nodemon 工具
     - npm install nodemon -g
   - 2. 使用 nodemon 启动服务
     - nodemon app.js
3. express 路由
   - 什么是路由
     - 路由是指客户端的请求与服务器处理函数之间的映射关系
   - express 中的路由分三部分组成，分别是请求的类型、请求的路径、处理函数
     - app.METHOD(PATH, HANDLER)
       - app.get('/', (req, res) => {
         res.send('hello express')
         })
   - 模块化路由
     - 1. 为了方便对路由进行模块化管理，express 不建议将路由直接挂载在 app 上，而是推荐将路由抽离为单独的模块
     - 步骤:
       - 1. 调用 const router = express.Router() 方法创建路由对象
       - 2. router.METHOD(PATH, HANDLER) 定义路由
       - 3. 导出 module.exports = router
       - 4. 引入路由模块
         - 在主模块中引入路由模块，例如：const router = require('./routes')
       - 5. 使用路由模块
         - 在主模块中使用路由模块，例如：app.use('/api'(可加可不加), router)
   - express 中间件
     - 1. 什么是中间件
       - 本质就是一个 function 函数 中间件是指在请求和响应之间的一个函数，用于处理请求和响应
       - const middleware = (req, res, next) => {
         // 当前中间件的业务处理完毕后 必须调用 next() 函数，将请求传递给下一个中间件或路由处理函数
         next()
         }
     - 2. 全局生效的中间件
       - 1. app.use(中间件函数)
     - 3. 局部生效的中间件
       - app.get('/api', 中间件函数, (req, res) => {
         res.send('hello express')
         })
     - 4. 中间件的分类
       - 1. 应用级中间件
       - 2. 路由级中间件
       - 3. 错误处理中间件
       - 4. Express 内置的中间件
       - 5. 第三方中间件

- cors 跨域资源共享
  解决跨域问题的方案主要有两种：
  - 1.  CORS（推荐）
    - 使用：npm install cors const cors = require('cors') app.use(cors()):在路由之前
    - 配置：可以通过 cors 模块的配置选项来定制跨域策略，例如：
      - 1. 允许所有域名跨域：app.use(cors({ origin: '\*' }))
      - 2. 允许指定域名跨域：app.use(cors({ origin: 'http://localhost:8080' }))
    - cors 请求分类
      - 简单请求：GET、POST、HEAD 请求，且请求头中只包含简单的请求头字段（如：Accept、Content-Type、Authorization 等）
      - 预检请求：OPTIONS 请求，用于预检服务器是否允许跨域请求，预检请求会先发送一个 OPTIONS 请求，服务器根据请求头中的信息判断是否允许跨域请求
  - 2.  JSONP 技术（有缺陷 只支持 GET 请求）
    - 原理：利用 <script> 标签的 src 属性可以跨域请求资源的特性，将请求参数作为回调函数的参数，将响应数据作为回调函数的参数传递回来

## 8. 数据库和身份认证

- 关系型数据库和非关系型数据库
  - 关系型数据库：MySQL、PostgreSQL、SQLite 等
  - 非关系型数据库：MongoDB、Redis 等
- 操作数据库
  - import \* as mysql from 'mysql2';
  - 创建连接池
    - const pool = mysql.createPool({
      host: 'localhost',
      user: 'root',
      password: '123456',
      database: 'test'
      })
  - db.query('SELECT \* FROM users', (err, results) => {
    if (err) {
    console.error(err);
    return;
    }
    console.log(results);
    })
- web 开发模式
  - 1. 基于服务器端渲染（SSR）
    - 1. 服务器发送给客户端的 HTML 页面，是服务器通过字符串的拼接，动态完成的，因此客户端不需要使用 ajax 请求页面数据
    - 2. 服务器端渲染的优势
      - 1. 搜索引擎优化（SEO）：由于服务器端渲染的页面是完整的 HTML 文档，因此搜索引擎可以直接索引到页面内容，提高搜索引擎排名
      - 2. 首屏加载速度快：由于服务器端渲染的页面是完整的 HTML 文档，因此客户端只需要下载一次页面，即可直接渲染出来，首屏加载速度快
    - 3. 服务器端渲染的劣势
      - 1. 占用服务器端资源，增加服务器端压力
      - 2. 不利于前后端开发，开发效率低
  - 2. 基于前后端分离
    - 优势
      - 1. 开发体验好
      - 2. 用户体验好
      - 3. 减轻了服务器端的渲染压力
    - 劣势
      - 1. 不利于 SEO 优化
