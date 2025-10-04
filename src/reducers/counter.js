export const CounterReducer = (count = 0, action) => {

	switch (action.type) {
		case "COUNTER_UP":
			return count + 1
		case "COUNTER_DOWN":
			return count - 1
		case "COUNTER_RESET":
			return count = 0
		default:
			return count;
	}
}