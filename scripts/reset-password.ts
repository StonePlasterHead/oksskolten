import { hashSync } from 'bcryptjs'
import { getDb } from '../server/db.js'

const db = getDb()
const newHash = hashSync('test', 12)
db.prepare("UPDATE users SET password_hash = ? WHERE email = 'test@test.com'").run(newHash)
console.log('Password reset to: test')
