import { Routes, Route } from "react-router-dom";
import DogRegistration from "./components/DogRegistration";
import DogList from "./components/DogList";

function App() {
  return (
    <Routes>
      <Route path="/" element={<DogRegistration />} />
      <Route path="/dashboard" element={<DogList />} />
    </Routes>
  );
}

export default App;