import { Navbar, Welcome, Dock, Home } from "#components";
import {
    Finder,
    Resume,
    Safari,
    Terminal,
    Contact,
    Photos,
} from "#windows";
import { createTextWindow } from "#windows/Text";
import { createImageWindow } from "#windows/Image";
import useWindowsStore from "#store/window";

export function App() {
  const windows = useWindowsStore((state) => state.windows);
  const textWindowKeys = Object.keys(windows).filter((key) => key.startsWith("txtfile-"));
  const imageWindowKeys = Object.keys(windows).filter((key) => key.startsWith("imgfile-"));

  return (
    <main>
      <Navbar />
      <Welcome />
      <Dock />

      <Safari />
      <Terminal />
      <Resume />
      <Finder />
      <Contact />
      <Photos />
      {textWindowKeys.map((windowKey) => {
        const TextWindow = createTextWindow(windowKey);
        return <TextWindow key={windowKey} />;
      })}
      {imageWindowKeys.map((windowKey) => {
        const ImageWindow = createImageWindow(windowKey);
        return <ImageWindow key={windowKey} />;
      })}
      <Home />
    </main>
  )
}

export default App;