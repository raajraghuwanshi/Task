import http from 'node:http'
import { getInitialProductCount, handleApiRequest } from './handler.js'

const PORT = Number(process.env.PORT) || 3001

const server = http.createServer(handleApiRequest)

server.listen(PORT, () => {
  console.log(`Demo products API running at http://localhost:${PORT}`)
  console.log(`Loaded ${getInitialProductCount()} products in memory (array store, no database)`)
})
