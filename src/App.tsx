import { Navbar, Welcome, Dock } from "#components";
import { Safari, Terminal } from "#windows";

export function App() {
  return (
    <main>
      <Navbar />
      <Welcome />
      <Dock />

      <Safari />
      <Terminal />
    </main>
  )
}

export default App;