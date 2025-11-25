import { useEffect, useState } from 'react';
import TodoContext from './TodoContext';

//key
const TODOS = 'todos';

export function TodoProvider({ children }) {
  const savedTodos = localStorage.getItem(TODOS);
  //parse para pegar
  const [todos, setTodos] = useState(savedTodos ? JSON.parse(savedTodos) : []);
  const [showDialog, setShowDialog] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState();

  const openFormTodoDialog = (todo) => {
    if (todo) {
      setSelectedTodo(todo);
    }
    setShowDialog(true);
  };
  const closeFormTodoDialog = () => {
    setShowDialog(false);
    setSelectedTodo(null);
  };
  useEffect(() => {
    //stringfy to save
    localStorage.setItem(TODOS, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (formData) => {
    const description = formData.get('description');
    setTodos((prevState) => {
      const todo = {
        id: prevState.length + 1,
        description: description,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      return [...prevState, todo];
    });
  };

  const toggleTodoCompleted = (todo) => {
    setTodos((prevState) => {
      return prevState.map((t) => {
        if (t.id === todo.id) {
          return {
            //tudo continua normal, mas o completed muda
            ...t,
            completed: !t.completed,
          };
        }
        return t;
      });
    });
  };

  const removeTodo = (todo) => {
    setTodos((prevState) => {
      //filtramos todos os todos que é diferente ao passado
      return prevState.filter((t) => t.id != todo.id);
    });
  };
  const editTodo = (formData) => {
    setTodos((prevState) => {
      return prevState.map((t) => {
        if (t.id === selectedTodo.id) {
          return {
            //tudo continua normal, mas o completed muda
            ...t,
            description: formData.get('description'),
          };
        }
        return t;
      });
    });
  };
  return (
    <TodoContext
      value={{
        todos,
        addTodo,
        toggleTodoCompleted,
        removeTodo,
        showDialog,
        openFormTodoDialog,
        closeFormTodoDialog,
        selectedTodo,
        editTodo,
      }}
    >
      {children}
    </TodoContext>
  );
}
