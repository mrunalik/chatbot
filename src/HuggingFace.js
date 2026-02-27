// src/HuggingFace.js
export async function getBotReply(userMessage) {

    try {
        const res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: userMessage })
        });

        const text = await res.text();
        if (!res.ok) {
            console.error("Backend error:", res.status, text);
            return `Error: ${res.status} ${res.statusText}`;
        }

        const data = JSON.parse(text);

        // Common HF shapes
        if (data.generated_text) return data.generated_text;
        if (Array.isArray(data) && data[0]?.generated_text) return data[0].generated_text;
        if (data.error) return `Model error: ${data.error}`;

        // Fallbacks
        return data[0]?.generated_text || data[0]?.text || data.reply || JSON.stringify(data);
    } catch (err) {
        console.error("Fetch/parse error:", err);
        return "Sorry, I couldn't reply.";
    }
}
