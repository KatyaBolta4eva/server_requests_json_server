import { useState } from 'react';
import { useRequestGetToDo } from './hooks';
import { Field } from './components/Field';
import { List } from './components/List';
import './App.css';

function App() {
	const [newTask, setNewTask] = useState('');
	const [refreshToDosFlag, setRefreshToDosFlag] = useState(false);
	const refreshToDos = () => setRefreshToDosFlag(!refreshToDosFlag);

	const { toDos } = useRequestGetToDo(refreshToDosFlag);

	return (
		<>
			<h1 className="app-title">TODO List</h1>
			<Field
				type="text"
				placeholder="Введите новое задание..."
				value={newTask}
				setValue={setNewTask}
				refreshToDos={refreshToDos}
			/>

			<List toDos={toDos} refreshToDos={refreshToDos} />
		</>
	);
}

export default App;
