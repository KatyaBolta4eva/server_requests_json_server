import { useState, useEffect } from 'react';

export const useRequestGetToDo = (refreshToDosFlag) => {
	const [toDos, setToDos] = useState([]);

	useEffect(() => {
		fetch(' http://localhost:3000/toDos')
			.then((loadedData) => loadedData.json())
			.then((loadedToDos) => {
				setToDos(loadedToDos);
			});
	}, [refreshToDosFlag]);

	return {
		toDos,
	};
};
