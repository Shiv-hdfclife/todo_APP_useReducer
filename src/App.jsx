import { useReducer, useState } from 'react';
import { Trash2, Plus, CheckCircle2, Circle } from 'lucide-react';

// Initial state
const initialState = {
  todos: [],
  filter: 'all'
};

// Reducer function
function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: Date.now(),
            text: action.payload,
            completed: false
          }
        ]
      };

    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      };

    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload)
      };

    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload
      };

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [inputValue, setInputValue] = useState('');

  // Add todo handler
  const handleAddTodo = () => {
    if (inputValue.trim()) {
      dispatch({ type: 'ADD_TODO', payload: inputValue });
      setInputValue('');
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  // Filter todos based on selected filter
  const getFilteredTodos = () => {
    switch (state.filter) {
      case 'completed':
        return state.todos.filter(todo => todo.completed);
      case 'incomplete':
        return state.todos.filter(todo => !todo.completed);
      default:
        return state.todos;
    }
  };

  const filteredTodos = getFilteredTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Todo List</h1>
          <p className="text-gray-600">Manage your tasks with useReducer</p>
        </div>

        {/* Add Todo Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter a new todo..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={handleAddTodo}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Plus size={20} />
              Add
            </button>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => dispatch({ type: 'SET_FILTER', payload: 'all' })}
              className={`px-4 py-2 rounded-lg transition-colors ${state.filter === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              All ({state.todos.length})
            </button>
            <button
              onClick={() => dispatch({ type: 'SET_FILTER', payload: 'incomplete' })}
              className={`px-4 py-2 rounded-lg transition-colors ${state.filter === 'incomplete'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              Incomplete ({state.todos.filter(t => !t.completed).length})
            </button>
            <button
              onClick={() => dispatch({ type: 'SET_FILTER', payload: 'completed' })}
              className={`px-4 py-2 rounded-lg transition-colors ${state.filter === 'completed'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              Completed ({state.todos.filter(t => t.completed).length})
            </button>
          </div>
        </div>

        {/* Todo List */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              {state.todos.length === 0 ? (
                <p>No todos yet. Add one to get started! 🚀</p>
              ) : (
                <p>No {state.filter} todos found.</p>
              )}
            </div>
          ) : (
            <ul className="space-y-2">
              {filteredTodos.map(todo => (
                <li
                  key={todo.id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                >
                  <button
                    onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
                    className="flex-shrink-0 text-indigo-600 hover:text-indigo-700"
                  >
                    {todo.completed ? (
                      <CheckCircle2 size={24} className="text-green-600" />
                    ) : (
                      <Circle size={24} />
                    )}
                  </button>

                  <span
                    onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
                    className={`flex-1 cursor-pointer ${todo.completed
                      ? 'line-through text-gray-400'
                      : 'text-gray-800'
                      }`}
                  >
                    {todo.text}
                  </span>

                  <button
                    onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}
                    className="flex-shrink-0 text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={20} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Stats */}
        {state.todos.length > 0 && (
          <div className="mt-6 bg-white rounded-lg shadow-lg p-4">
            <div className="flex justify-around text-center">
              <div>
                <p className="text-2xl font-bold text-indigo-600">{state.todos.length}</p>
                <p className="text-gray-600 text-sm">Total</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">
                  {state.todos.filter(t => t.completed).length}
                </p>
                <p className="text-gray-600 text-sm">Completed</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-600">
                  {state.todos.filter(t => !t.completed).length}
                </p>
                <p className="text-gray-600 text-sm">Remaining</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}