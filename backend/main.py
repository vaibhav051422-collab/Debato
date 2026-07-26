# backend/main.py
import os
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from chain import build_debate_chain, reset_session

load_dotenv()

app = FastAPI(title="Voice Debate API")

# Allow the Next.js dev server (and your deployed frontend) to call this.
# Tighten allow_origins to your real frontend URL(s) before shipping.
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
        chain = build_debate_chain(req.personaId, req.topic, req.sessionId)
        result = chain.invoke({"input": req.input})
        return {"reply": result["response"], "persona": req.personaId}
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