import React from "react";
import data from "@/data/data.json";
import Card from "@components/Card";

export default function App() {
  return (
    <div className="grid">
      {data.data.children.map((post, i) => (
        <Card
          score={post.data.score}
          title={post.data.title}
          url={post.data.url}
          selftext_html={post.data.selftext_html}
          key={post.data.id}
          index={i}
        />
      ))}
    </div>
  );
}
