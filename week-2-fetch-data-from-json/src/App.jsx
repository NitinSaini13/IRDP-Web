import "./App.css";
import Records from "./record.json";

function App() {
  return (
    <div className="App">
      <h2>Employee Records</h2>

      {Records && Records.map((record) => (
        <div className="box" key={record.id}>
          <strong>{record.name}</strong>
          <br />
              {record.salary}<br/>
              {record.city}
          {record && record.department.map((data) => (
            <div key={record.id}>
              ** {data.dep} ** <br/> <br/>
            </div>
          
          ))}
            
        </div>
      ))}
    </div>
  );
}

export default App;