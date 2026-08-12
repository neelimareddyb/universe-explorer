from fastapi import FastAPI

app = FastAPI(title="Universe Explorer API")

@app.get("/")
def read_root():
    return {"message": "Welcome to the Universe Explorer API!"}
