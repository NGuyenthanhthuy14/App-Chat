import './App.css';
import { Counter } from './components/Counter/Counter'
import { Provider } from 'react-redux'
import { store } from './store';
import { Todo } from './components/Todo/Todo';

function App() {
  return (
    <>
      <Provider store={store}>
        <Counter/>
        <div>---------------------------------------</div>
        <Todo/>
      </Provider>
    </>
  );
}

export default App;
