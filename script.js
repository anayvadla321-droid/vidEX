```javascript
async function createVideo() {

    const prompt = document.getElementById("prompt").value.trim();
    const length = document.getElementById("length").value;
    const style = document.getElementById("style").value;

    const button = document.getElementById("createButton");
    const status = document.getElementById("status");

    if (!prompt) {
        status.textContent = "⚠️ Please describe your video first.";
        return;
    }

    button.disabled = true;

    status.textContent = "🧠 Creating your story...";

    try {

        /*
         * This will connect to our backend later.
         *
         * DO NOT put an AI API key here.
         * Your API key belongs on the backend.
         */

        const response = await fetch(
            "YOUR_BACKEND_URL/generate",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    prompt: prompt,
                    length: Number(length),
                    style: style
                })
            }
        );

        if (!response.ok) {
            throw new Error("Generation failed.");
        }

        const data = await response.json();

        status.textContent = "🎬 Your video is ready!";

        const result = document.getElementById("result");
        const video = document.getElementById("videoPlayer");
        const download = document.getElementById("downloadButton");

        video.src = data.video_url;
        download.href = data.video_url;

        result.classList.remove("hidden");

    } catch (error) {

        console.error(error);

        status.textContent =
            "❌ Something went wrong. The AI backend isn't connected yet.";

    } finally {

        button.disabled = false;

    }
}
```
