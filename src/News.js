import React, { useEffect, useState } from "react";

export default function News() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/news")
      .then((res) => res.json())
      .then(setNews);
  }, []);

  return (
    <div>
      <h2>Latest Tech News</h2>

      {news.map((n) => (
        <div key={n.id} style={{ marginBottom: 10 }}>
          <a href={n.url} target="_blank" rel="noreferrer">
            {n.title}
          </a>
          <p>Score: {n.score}</p>
          <p>By: {n.by}</p>
        </div>
      ))}
    </div>
  );
}
