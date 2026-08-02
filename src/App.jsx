import "./App.css";
import ProfileCard from "./components/ProfileCard";

function App() {
  return (
    <div className="app">

      <div className="container">

        <h1 className="title">
          Interactive Team Profile Card
        </h1>

        <p className="subtitle">
          React Event Handling Group Project
        </p>

        <ProfileCard />

      </div>

    </div>
  );
}

export default App;