import Todoheader from "./components/Todoheader"

const App = () => {
  return (
    <div className="container">
      {/* header */}
      <TodoHeader/>
     {/* forms */}
      <div className='form-container'>
        <input type="Enter your task"/>
        <button>Save task</button>
      
      </div>
      {/* list of todos */}
      <div className='todo-container'>
        <ul className='todo-lists'>
          <li>
            <p>Learn react for 20 minutes</p>
            <button>Delete</button>
          </li>
          <li>
            <p>Learn Django for 20 minutes</p>
            <button>Delete</button>
          </li>
          <li>
            <p>Learn python for 20 minutes</p>
            <button>Delete</button>
            <li>
            <p>Learn c++ for 20 minutes</p>
            <button>Delete</button>
          </li>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default App
