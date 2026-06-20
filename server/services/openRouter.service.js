import axios from "axios"

export const askAi = async (messages) => {
    try {
        if(!messages || !Array.isArray(messages) || messages.length === 0) {
            throw new Error("Messages array is empty.");
        }

        // Using OpenAI API directly
        const response = await axios.post("https://api.openai.com/v1/chat/completions",
            {
                model: "gpt-4o-mini",
                messages: messages

            },
            {
            headers: {
            Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
        },});

        const content = response?.data?.choices?.[0]?.message?.content;

        if (!content || !content.trim()) {
      throw new Error("AI returned empty response.");
    }

    return content
    } catch (error) {
            console.error("OpenAI Error:", error.response?.data || error.message);
    throw new Error("OpenAI API Error: " + (error.response?.data?.error?.message || error.message));

    }
}
