import { useState } from 'react';
import { Task } from './Task';
import { Search } from './Search';
import styles from './List.module.css';

export const List = ({ toDos, refreshToDos }) => {
	const [isSorting, setIsSorting] = useState(false);
	const [searchText, setSearchText] = useState('');
	const [isSearching, setIsSearching] = useState(false);

	const handleSortingClick = () => {
		setIsSorting(!isSorting);
	};

	let displayedToDos = [...toDos];

	if (isSorting) {
		displayedToDos = displayedToDos.sort((todoItem1, todoItem2) =>
			todoItem1.todo.localeCompare(todoItem2.todo, 'ru', { sensitivity: 'base' }),
		);
	}

	if (isSearching && searchText) {
		displayedToDos = displayedToDos.filter((todoItem) =>
			todoItem.todo.toLowerCase().includes(searchText.toLowerCase()),
		);
	}

	return (
		<div className={styles.listContainer}>
			<div>
				<Search
					searchText={searchText}
					setSearchText={setSearchText}
					isSearching={isSearching}
					setIsSearching={setIsSearching}
				/>
			</div>
			<button className={styles.sortButton} onClick={handleSortingClick}>
				{isSorting ? 'Вернуть исходный порядок' : 'Сортировать'}
			</button>
			<div className={styles.tasksContainer}>
				{displayedToDos.map(({ id, todo }) => (
					<Task key={id} id={id} todo={todo} refreshToDos={refreshToDos} />
				))}
			</div>
		</div>
	);
};
