# backend/main.py
import os
from dotenv import load_dotenv

load_dotenv()  # must run before importing chain — chain.py reads env vars at import time

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from chain import run_debate_turn, reset_session

app = FastAPI(title="Voice Debate API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        os.getenv("FRONTEND_URL", ""),
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)


class DebateRequest(BaseModel):
    input: str
    personaId: str
    topic: str
    sessionId: str


class ResetRequest(BaseModel):
    sessionId: str


@app.post("/debate")
def debate_turn(req: DebateRequest):
    try:
        reply = run_debate_turn(req.personaId, req.topic, req.sessionId, req.input)
        return {"reply": reply, "persona": req.personaId}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.delete("/debate")
def debate_reset(req: ResetRequest):
    reset_session(req.sessionId)
    return {"ok": True}


@app.get("/health")
def health():
    return {"status": "ok"}