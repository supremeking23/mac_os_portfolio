import { Navbar, Welcome, Dock } from "#components";
import { Finder, Resume, Safari, Terminal } from "#windows";

export function App() {
  return (
    <main>
      <Navbar />
      <Welcome />
      <Dock />

      <Safari />
      <Terminal />
      <Resume />
      <Finder />
    </main>
  )
}

export default App;