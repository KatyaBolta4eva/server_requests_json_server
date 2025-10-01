import { useRequestDeleteToDo, useRequestUpdateToDo } from '../hooks';
import { useState } from 'react';
import styles from './Task.module.css';

export const Task = ({ id, todo, refreshToDos }) => {
	const [isEditing, setIsEditing] = useState(false);
	const [editText, setEditText] = useState(todo);

	const { isUpdate, requestUpdateToDo } = useRequestUpdateToDo(
		id,
		editText,
		refreshToDos,
	);
	const { isDelete, requestDeleteToDo } = useRequestDeleteToDo(id, refreshToDos);

	const handleEditClick = () => {
		setIsEditing(true);
		setEditText(todo);
	};

	const handleSaveClick = () => {
		requestUpdateToDo();
		setIsEditing(false);
	};

	const handleCancelClick = () => {
		setIsEditing(false);
	};

	return (
		<>
			{isEditing ? (
				<div className={styles.editContainer}>
					<input
						className={styles.editInput}
						key={id}
						value={editText}
						onChange={({ target }) => setEditText(target.value)}
					/>
					<button
						className={styles.button}
						disabled={isUpdate}
						onClick={handleSaveClick}
					>
						Сохранить
					</button>
					<button
						className={styles.button}
						disabled={isUpdate}
						onClick={handleCancelClick}
					>
						Отмена
					</button>
				</div>
			) : (
				<div className={styles.taskContainer}>
					<div>{todo}</div>
					<button className={styles.button} onClick={handleEditClick}>
						Редактировать
					</button>
					<button
						className={styles.button}
						disabled={isDelete}
						onClick={requestDeleteToDo}
					>
						Удалить задание
					</button>
				</div>
			)}
		</>
	);
};
