import React from "react";
import type { Todo } from "./types";
import dayjs from "dayjs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faClock } from "@fortawesome/free-solid-svg-icons";

type Props = {
  todos: Todo[];
};

const TodoList = (props: Props) => {
  const todos = props.todos;

  if (todos.length === 0) {
    return (
      <div className="text-red-500">
        現在、登録されているタスクはありません。
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <div
          key={todo.id}
          className="rounded-md border border-slate-300 bg-white px-4 py-3 shadow-xs"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={todo.isDone}
                readOnly
                className="size-4 cursor-pointer accent-indigo-600"
              />
              <span
                className={
                  todo.isDone ? "text-slate-400 line-through" : "font-bold"
                }
              >
                {todo.name}
              </span>
            </div>
            <div className="flex items-center space-x-1 text-amber-500">
              {Array.from({ length: todo.priority }).map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} className="text-xs" />
              ))}
            </div>
          </div>

          {todo.deadline && (
            <div className="mt-1 flex items-center space-x-1 text-xs text-slate-500">
              <FontAwesomeIcon icon={faClock} />
              <span>
                期限: {dayjs(todo.deadline).format("YYYY/MM/DD HH:mm")}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default TodoList;