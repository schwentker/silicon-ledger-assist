from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow requests from Angular dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class MessageRequest(BaseModel):
    message: str

@app.post("/api/analyze")
def analyze_intent(req: MessageRequest):
    msg = req.message.lower()
    if "help" in msg or "error" in msg:
        reply = "It sounds like you might need support. Try explaining your issue."
        intent_type = "Escalate"
    elif "balance" in msg:
        reply = "Fetching your account balance... (simulated)"
        intent_type = "Action"
    else:
        reply = f"You said: {req.message}"
        intent_type = "Info"

    return {
        "type": intent_type,
        "topic": "general",
        "reply": reply,
        "suggestions": [
            {"question": "How can I reach support?", "answer": "Contact our help desk."},
            {"question": "What services are available?", "answer": "Check our knowledge base."}
        ]
    }

@app.post("/api/escalate")
def escalate_issue(data: dict):
    reason = data.get("reason", "")
    return {"status": "ok", "message": f"Escalation received: {reason}"}