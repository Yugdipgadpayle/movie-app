const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export const getMovieRecommendations = async (query) => {
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        input: `Suggest 5 movies similar to ${query}. Only give movie names separated by commas.`,
      }),
    });

    // ❗ Check if request failed
    if (!response.ok) {
      console.error("API Error:", response.status);
      return "John Wick, Taken, The Equalizer, Nobody, Extraction";
    }

    const data = await response.json();

    // ❗ Safe access
    if (!data.output || !data.output[0]) {
      return "John Wick, Taken, The Equalizer, Nobody, Extraction";
    }

    return data.output[0].content[0].text;

  } catch (error) {
    console.error("AI Error:", error);

    // fallback (VERY IMPORTANT)
    return "John Wick, Taken, The Equalizer, Nobody, Extraction";
  }
};