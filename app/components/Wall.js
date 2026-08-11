"use client";

import { useEffect, useRef, useState } from "react";

const POLL_INTERVAL_MS = 4000;

export default function Wall() {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchMessages() {
      try {
        const res = await fetch("/api/messages", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled) setMessages(data.messages ?? []);
      } catch {
        // Ignore transient network errors; the next poll will retry.
      }
    }

    fetchMessages();
    const interval = setInterval(fetchMessages, POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!draft.trim() || submitting) return;

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: draft.trim() }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Try again.");
        return;
      }

      setMessages((prev) => [data.message, ...prev].slice(0, 200));
      setDraft("");
    } catch {
      setError("Couldn't post that — check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="wall">
      <form className="composer" onSubmit={handleSubmit}>
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Ask anything, anonymously..."
          maxLength={500}
          rows={3}
        />
        <button type="submit" disabled={submitting || !draft.trim()}>
          {submitting ? "Posting..." : "Post anonymously"}
        </button>
        {error && <p className="error">{error}</p>}
      </form>

      <ul className="messages">
        {messages.length === 0 && (
          <li className="empty">No messages yet — be the first!</li>
        )}
        {messages.map((message) => (
          <li key={message.id} className="message">
            {message.content}
          </li>
        ))}
      </ul>
    </section>
  );
}
