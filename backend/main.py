from fastapi import FastAPI

app = FastAPI(title="Assistente de Saúde API")


@app.get("/health")
def health():
    return {"status": "ok"}
