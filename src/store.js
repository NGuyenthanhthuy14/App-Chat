import { combineReducers, createStore } from 'redux'
import { CounterReducer } from './reducers/counter'
import { TodoReducer } from './reducers/todo'

// Hợp nhất tất cả reducer làm 2
const allReducer = combineReducers({
	counter: CounterReducer,
	todo: TodoReducer
})

export const store = createStore(allReducer)