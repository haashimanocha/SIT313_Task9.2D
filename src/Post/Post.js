
import React, { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { githubDark } from "@uiw/codemirror-theme-github";
import ReactMarkdown from "react-markdown";
import "./Post.css";

export default function PostForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ title, content });
    alert("✅ Post submitted! Check console for data.");
    setTitle("");
    setContent("");
  };

  return (
    <div className="post-page">
      <form onSubmit={handleSubmit} className="post-form">
        <input
          type="text"
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="post-title"
        />
        <div className="editor-preview">
          <div className="editor-section">
            <h3>Write your question or code:</h3>
            <CodeMirror
              value={content}
              height="250px"
              extensions={[javascript()]}
              theme={githubDark}
              onChange={(value) => setContent(value)}
            />
          </div>
          <div className="preview-section">
            <h3>Live Preview:</h3>
            <div className="markdown-preview">
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          </div>
        </div>
        <button type="submit" className="submit-btn">
          Post
        </button>
      </form>
    </div>
  );
}
