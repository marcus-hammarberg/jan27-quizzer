import release from "../package.json";

export default function Home() {
  return (
    <main>
      <h1>Welcome to Quizzer</h1>
      <p>Version {release.version}</p>
    </main>
  );
}
