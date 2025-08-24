from fastapi import FastAPI
from pydantic import BaseModel
from datetime import datetime

app = FastAPI()

class User(BaseModel):
    id: int
    name: str

DB = {1: {"id": 1, "name": "Ada Lovelace"}}

@app.get("/users/health")
def health():
    return {"ok": True, "service": "user-service", "ts": datetime.utcnow().isoformat()}

@app.get("/users/{user_id}")
def get_user(user_id: int):
    u = DB.get(user_id)
    return u or {"error": "not found"}
