import { useDispatch } from "react-redux";
import { todoCreate } from "../../actions/todo";

export const TodoCreate = () => {
	const dispatch = useDispatch()

	const handleCreate = (event) => {
		event.preventDefault();
		const content = event.target.content.value;
		if (content) {
			dispatch(todoCreate(content));
			event.target.content.value = ""
		}
	}
	return (
		<>
			<form onSubmit={handleCreate}>
				<input type="text" name="content" placeholder="Nhập nội dung...."/>
				<button>Tạo mới</button>
			</form>
		</>
	)
}