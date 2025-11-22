const axios = require("axios");

exports.getNews = async (req, res) => {
  try {
    const topStories = await axios.get("https://hacker-news.firebaseio.com/v0/topstories.json");
    const ids = topStories.data.slice(0, 5);

    const stories = await Promise.all(
      ids.map(async id => {
        const detail = await axios.get(
          `https://hacker-news.firebaseio.com/v0/item/${id}.json`
        );
        return detail.data;
      })
    );

    res.json(stories);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch news" });
  }
};
