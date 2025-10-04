import { useSelector } from "react-redux"
import { TodoItem } from "./TodoItem"

export const TodoList = () => {

	const todoList = useSelector(state => state.todo)
		
	return (
		<>
			<ul>
				{todoList && (
					todoList.map (item => (
						<TodoItem item = {item} key = {item.id}/>
					))
				)}
			</ul>
		</>
	)
}