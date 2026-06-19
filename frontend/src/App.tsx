import "./App.css";
import ApplicationList from "./components/ApplicationList";
import AddApplication from "./components/AddApplication";

function App() {
  return (
    <div className="container">
      <h1>💼 Job Application Tracker</h1>

      <AddApplication refresh={() => window.location.reload()} />

      <ApplicationList />
    </div>
  );
}

export default App;
