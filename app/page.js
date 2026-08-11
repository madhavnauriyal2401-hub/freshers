import Wall from "./components/Wall.js";

export default function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <h1>Hello Freshers, kaise ho? 👋</h1>
        <p>
          Drop an anonymous question or shout-out below — no login, no names,
          just the wall.
        </p>
      </section>
      <Wall />
    </main>
  );
}
