from fastapi import FastAPI

app = FastAPI(title="Student Shift API")


@app.get("/")
async def root():
    return {"status": "healthy"}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("backend.server:app", host="0.0.0.0", port=8000, reload=True)
