const { userName } = require('./exports')
console.log('userName:', userName)

const moduleExports = require('./moduleexports')
console.log('moduleExports:', moduleExports.userAge)
