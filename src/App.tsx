import EmptyPollPlaceholder from "./components/EmptyPollPlaceholder";

export default function App() {
  return (
    <main className="page">
      <h1>Team Lunch Poll</h1>
      <p className="tagline">
        A lightweight app for deciding what the team eats together: create a
        lunch poll, add options, vote, and see the current winner.
      </p>
      <section className="content" aria-label="Polls">
        <EmptyPollPlaceholder />
      </section>
    </main>
  );
}
