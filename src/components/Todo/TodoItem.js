import { useDispatch } from "react-redux"
import { todoComplete, todoDelete } from "../../actions/todo"

export const TodoItem = (props) => {
	const dispatch = useDispatch()
	const { item } = props
	
	const handleDelete = () => {
		dispatch (todoDelete(item.id))
	}

	const handleComplete = () => {
		dispatch(todoComplete(item.id))
	}

	return (
		<>
			<li>
				<span
					style={{ textDecoration: item.completed  ? "line-through" : "none"}}
				>
					{item.content}
				</span>
				{item.completed  ? (
					<button onClick={handleComplete}>Hoàn tác</button>
				): (
					<button onClick={handleComplete}>Hoàn thành</button>
				)}
				<button onClick={handleDelete}>Xoá</button>
			</li>
		</>
	)
} 