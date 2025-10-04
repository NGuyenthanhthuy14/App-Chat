const initTodo = [
	{
		id: 1,
		content: "Công việc 1",
		completed: false
	},

	{
		id: 2,
		content: "Công việc 2",
		completed: true
	}
]

export const TodoReducer = (state = initTodo, action) => {
	let newState = [...state]

	switch (action.type) {
		case "CREATE_TODO":
			newState.push({
				id: Date.now(),
				content: action.content,
				completed: false
			})
			return newState

		case "DELETE_TODO":
			newState = newState.filter (item => item.id !== action.id)
			return newState

		case "COMPLETE_TODO":
			const index = newState.findIndex (item => item.id === action.id)
			newState[index].completed = !newState[index].completed
			return newState
		default:
			return state
	}
}