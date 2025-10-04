import { useDispatch, useSelector } from "react-redux"
import { CounterDown, CounterReset, CounterUp } from "../../actions/counter";

export const Counter = () => {
	const count = useSelector(states => states.counter)
	// Hàm gửi dữ liệu lên reducer
	const dispatch = useDispatch();

	const handleUp = () => {
		dispatch (CounterUp())
	}

	const handleDown = () => {
		dispatch (CounterDown())
	}

	const handleReset = () => {
		dispatch (CounterReset())
	}

	return (
		<>
			<h1>Counter: {count}</h1>
			<button onClick={handleUp}>Up</button>
			<button onClick={handleDown}>Down</button>
			<button onClick={handleReset}>Reset</button>
		</>
	)
}