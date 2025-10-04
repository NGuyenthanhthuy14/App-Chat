export const todoCreate = (content) => {
	return {
		type: "CREATE_TODO",
		content: content
	}
}

export const todoDelete = (id) => {
	return {
		type: "DELETE_TODO",
		id: id
	}
}

export const todoComplete = (id) => {
	return {
		type: "COMPLETE_TODO",
		id: id
	}
}

