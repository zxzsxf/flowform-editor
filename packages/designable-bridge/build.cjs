const fs = require('fs')
const path = require('path')
const root = __dirname
fs.mkdirSync(path.join(root, 'dist'), { recursive: true })
for (const file of ['index.js', 'index.d.ts']) fs.copyFileSync(path.join(root, 'src', file), path.join(root, 'dist', file))
