const app = require('./src/app')
const MongoDB = require('./db/db')
MongoDB()
app.listen(3000, () => {
  console.log('Server is running on port 3000')
})
