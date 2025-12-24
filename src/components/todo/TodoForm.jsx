import { useEffect, useState } from "react"
import {addTodo, deleteTodos, getTodo, updateTodos} from "../../api/todoApi"
import "./Form.css"
function TodoForm() {
  const [job, setJob] = useState('')
  const [jobs, setJobs] = useState([])
  const [priority, setPriority] = useState('low')


  useEffect(() => {
    const fetchTodos = async () => {
      try {

      const res = await getTodo()
      setJobs(
        res.data.map(todo =>(
          { ...todo,
            id: todo._id,
            date : todo.createdAt? new Date(todo.createdAt).toLocaleDateString("vi-VN") : "-" 
          }))
      );
      } catch (err) {
          console.error("Lỗi khi fetch todos:", err);
          setJobs([]);
      }

    }

    fetchTodos()
  },[])

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (!job.trim()) return;
  try {
      const res = await addTodo({ title: job,priority });
      console.log(res)
      if(!res?.data) return

      setJobs(prev => [
        ...prev,
        {
          ...res.data,
          id: res.data._id,
          completed: res.data .completed ?? false, // nếu completed là null / undefined thì mặc định false
          date: res.data.createdAt
            ? new Date(res.data.createdAt).toLocaleDateString("vi-VN")
            : "-"
        }
      ]);

      setJob("");
    } catch (err) {
      console.error("Lỗi khi thêm todo:", err);
    }
  };


  const handleUpdate = async (todo) => {
    const newJob = prompt("nhập công việc mới :", todo.title);
    if (!newJob?.trim()) return;

    const updateTodo = { ...todo, title: newJob };

    try {
      await updateTodos(updateTodo, todo.id);

      setJobs(prev =>
        prev.map(t => (t.id === todo.id ? updateTodo : t))
      );
    } catch (err) {
      console.error("Lỗi khi update todo:", err);
    }
  };


  const handleDelete = async (id) => {
  try {
    await deleteTodos(id);
    setJobs(prev => prev.filter(todo => todo.id !== id));
  } catch (err) {
    console.error("Lỗi khi xóa todo:", err);
  }
};
 
  return(
    <div className="wrapper"
    style={{
      marginLeft : "400px"
    }}
    >
      <form onSubmit={handleSubmit}>
        <input
          value={job}
          onChange={e => setJob(e.target.value)}
        />
        <select
           value={priority}
           onChange={e =>setPriority(e.target.value)}
        >
          <option value="Low">Thấp</option>
          <option value="Medium">Trung bình</option>
          <option value="High">Cao</option>
        </select>
        <button type="submit">Submit</button>
      </form>

      <div className="list">
        <ul>
            {jobs.map((todo) => (
              <li key={todo.id}>
                <div className="item"
                >
                  <p>{todo.title}</p>
                  <p>{todo.priority}</p>
                  <p>{todo.completed ? "đã hoàn thành" : " chưa hoàn thành"}</p>
                  <p>{todo.date}</p>
                </div>
                <button onClick={() => handleUpdate(todo)}>Sửa</button>
                <button onClick={() => handleDelete(todo.id)}>Xóa</button>
              </li>
            ))}
        </ul>
      </div>
    </div>
  )
}

export default TodoForm