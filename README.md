# dev-notes

---

## Architecture Diagram

```
Browser
  |
  | HTTP (fetch)
  v
Next.js
  |
  | API call
  v
NestJS Controller
  |
  v
Service
  |
  v
Memory Store
```

---

## Notes Web App

Frontend:
- Next.js app router
- Calls backend via fetch

Backend:
- NestJS controllers handle routes
- Services hold logic
- Memory DB stores notes

Infra:
- Dockerfile per service
- docker-compose connects them

Mistakes I made:
- Env variable mismatch
- Port confusion
