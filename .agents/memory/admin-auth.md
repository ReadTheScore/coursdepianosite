---
name: Admin auth setup
description: How admin bcrypt hashing and seeding works for this project
---

# Admin auth

**Rule:** Never use pre-computed bcrypt hashes for seeding. Always generate at runtime using:
```
node -e "const bcrypt = require('./artifacts/api-server/node_modules/bcryptjs'); bcrypt.hash('password', 12).then(h => console.log(h))"
```
Then insert via executeSql.

**Why:** The executeSql sandbox cannot import bcryptjs, so pre-computing the hash is required. But copying a hash from memory or examples produces wrong results — the hash must be freshly generated from the actual node installation.

**Current admin credentials:**
- Email: admin@mypianopdf.com
- Password: admin123
- Table: admin_users

**How to apply:** Whenever seeding admin users or resetting passwords, generate the hash via the bash tool with node, then upsert with ON CONFLICT DO UPDATE.
