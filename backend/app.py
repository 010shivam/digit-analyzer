from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np
import logging

app =FastAPI()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

with open('./ml/logreg.pkl','rb') as f:
    model = joblib.load(f)

@app.get('/')
def root():
    return "hellow "

class DigitRequest (BaseModel):
    pixels : list #length 784

@app.post("/predict")
def predict(data: DigitRequest):
    x = (np.array(data.pixels)/255).reshape(1,-1)
    print(list(x),flush=True)
    pred = model.predict(x)
    print("Stats" ,x.sum(),x.max(),x.min(),flush=True)
    conf = round(float(model.predict_proba(x).max()),2)
    return {"message":int(pred[0]),
    "confidence": conf*100}
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
