import TaskList from './Components/TaskList'

function App() {
  document.title = "Todo App"

  return (
    <div className="App">
      <h1 style={{ textAlign: "center", marginTop: "100px" }}>
        Personal To-Do App
      </h1>

      <TaskList />
    </div>
  );
}

export default App;

