```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os

app = FastAPI(title="Kids Video AI")

# Allow your GitHub Pages website to communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class VideoRequest(BaseModel):
    prompt: str
    length: int
    style: str


@app.get("/")
def home():
    return {
        "status": "online",
        "message": "Kids Video AI backend is working!"
    }


@app.post("/generate")
async def generate_video(request: VideoRequest):

    print("New video request:")
    print("Prompt:", request.prompt)
    print("Length:", request.length)
    print("Style:", request.style)

    # -----------------------------------------
    # STEP 1:
    # AI will create the children's story here.
    # -----------------------------------------

    story = {
        "title": "AI Generated Story",
        "prompt": request.prompt,
        "length": request.length,
        "style": request.style,
        "scenes": []
    }

    # -----------------------------------------
    # STEP 2:
    # Each scene will eventually be turned
    # into an AI-generated video clip.
    # -----------------------------------------

    return {
        "success": True,
        "message": "Request received!",
        "story": story
    }
```
