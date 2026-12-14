"use client";
import { useState } from "react";

export const Body = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [tab, setTab] = useState("all");
  const addTodo = () => {
    if (text != "")
      setTodos([
        { id: todos.length + 1, name: text, isCompleted: false },
        ...todos,
      ]);
    setText("");
  };
  const checkTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };
  const deleteButton = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  const active = todos.filter((todo) => !todo.completed);
  const completed = todos.filter((todo) => todo.completed);
  const allTodos =
    tab === "all" ? todos : tab === "active" ? active : completed;
  return (
    <div className="flex justify-center mt-[200px] ">
      <div className="w-[800px] h-[636px] pt-[80px] pl-[64px]  mt-[170px] ml-[150px] bg-amber-900 rounded-[30px]">
        <div className="w-[672px] h-[520px] bg-blue-300 rounded-[24px]  ">
          <div className="w-[672px] h-[100px] flex flex-row gap-[24px] items-center pl-[30px]">
            <h1 className="text-black text-[24px]">My tasks</h1>
          </div>
          <div className="w-[608px] h-[74px] bg-[#F4F8F5] flex items-center ml-[32px] gap-[8px] rounded-[16px]">
            <input
              className="w-[454px] h-[56px] bg-[#F4F8F5] text-[#75867E] ml-[8px] text-[16px] px-[20px] "
              onChange={(event) => {
                setText(event.target.value);
              }}
              value={text}
              type="text"
              placeholder="What needs to get done?"
              name=""
              id=""
            />
            <button
              className="w-[128px] h-[48px] bg-[#D8E5DD] text-[#63796C] rounded-[12px] text-[14px] font-[600] "
              onClick={addTodo}
            >
              + Add task
            </button>
          </div>
          <div className="w-[672px] h-[57px] flex justify-end ">
            <p className="text-[#7A8881] text-[11px] mt-[12px] mr-[32px]">
              Enter to add a task
            </p>
          </div>
          <div className="ml-[32px] w-[672px] h-[48px] flex gap-[28px] items-center ">
            <button
              onClick={() => setTab("all")}
              className={
                tab === "all"
                  ? "text-blue-600 text-[14px] font-[600] font-bold underline"
                  : ""
              }
            >
              All
            </button>
            <button
              onClick={() => setTab("active")}
              className={
                tab === "active"
                  ? "text-blue-600 text-[14px] font-[600] font-bold underline"
                  : ""
              }
            >
              Active
            </button>
            <button
              onClick={() => setTab("completed")}
              className={
                tab === "completed"
                  ? "text-blue-600 text-[14px] font-[600] font-bold underline"
                  : ""
              }
            >
              Completed
            </button>
            <span>{checkTodo.length}</span>
          </div>
          <div className="w-[672px] h-[215px] ml-[30px] text-black text-[18px] flex flex-col gap-[10px] overflow-y-scroll ">
            {allTodos.map((todo) => {
              return (
                <>
                  {" "}
                  <div className="flex bg-amber-100 w-[600px] h-[40px] px-[20px] rounded-[30px] items-center ">
                    <div
                      key={todo.id}
                      className="flex gap-[10px] w-[600px] h-[30px] "
                    >
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => checkTodo(todo.id)}
                      />
                      <p>{todo.name}</p>
                    </div>
                    <div>
                      {" "}
                      <button onClick={() => deleteButton(todo.id)}>🗑️</button>
                    </div>{" "}
                  </div>
                </>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
