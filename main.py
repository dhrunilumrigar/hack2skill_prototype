from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# 1️create FastAPI app first
app = FastAPI()

# 2️add CORS middleware (so frontend can call backend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # during dev allow all
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- MODELS ---
class BrokerData(BaseModel):
    equity: float
    reserves: float
    losses: float
    intangibles: float
    liabilities: float

# --- STORAGE (temporary memory store) ---
broker_info = {}

# --- ROUTES ---
@app.post("/broker")
def save_broker(data: BrokerData):
    global broker_info
    broker_info = data.dict()
    return {"message": "Broker data saved successfully", "data": broker_info}

@app.get("/broker/networth")
def calculate_networth():
    if not broker_info:
        return {"error": "No broker data found"}

    networth = (
        broker_info["equity"]
        + broker_info["reserves"]
        - broker_info["losses"]
        - broker_info["intangibles"]
        - broker_info["liabilities"]
    )

    status = "Safe" if networth > 1000000 else "At Risk"
    return {"networth": networth, "status": status}

@app.get("/margin")
def margin_status():
    return [
        {"client": "C1", "position": 500000, "required_margin": 100000, "available_margin": 120000, "status": "Safe"},
        {"client": "C2", "position": 300000, "required_margin": 80000, "available_margin": 50000, "status": "At Risk"},
    ]

@app.get("/complaints")
def complaints():
    return [
        {"id": 1, "investor": "Investor A", "complaint": "Order delay", "status": "Resolved"},
        {"id": 2, "investor": "Investor B", "complaint": "Funds not credited", "status": "Pending"},
    ]
