import { Navbar, Welcome, Dock } from "#components";
import { Resume, Safari, Terminal } from "#windows";

export function App() {
  return (
    <main>
      <Navbar />
      <Welcome />
      <Dock />

      <Safari />
      <Terminal />
      <Resume />
    </main>
  )
}

export default App;