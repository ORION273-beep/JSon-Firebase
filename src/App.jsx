import React, { useEffect, useState } from 'react';
import axios from 'axios';
import debounce from 'lodash.debounce';
import {
	Container,
	Typography,
	TextField,
	Button,
	List,
	ListItem,
	ListItemText,
	IconButton,
	ListItemIcon,
	Checkbox,
	Paper,
	Box,
	Stack,
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';

const API_URL = 'http://localhost:3001/todos';

export const App = () => {
	const [todos, setTodos] = useState([]);
	const [newTodo, setNewTodo] = useState('');
	const [searchQuery, setSearchQuery] = useState('');
	const [editId, setEditId] = useState(null);
	const [editText, setEditText] = useState('');
	const [sortAlphabetical, setSortAlphabetical] = useState(false);

	useEffect(() => {
		fetchTodos();
	}, []);

	const fetchTodos = async () => {
		const response = await axios.get(API_URL);
		setTodos(response.data);
	};

	const addTodo = async () => {
		if (newTodo.trim()) {
			await axios.post(API_URL, { title: newTodo, completed: false });
			setNewTodo('');
			fetchTodos();
		}
	};

	const updateTodo = async (id, updates) => {
		await axios.patch(`${API_URL}/${id}`, updates);
		fetchTodos();
	};

	const deleteTodo = async (id) => {
		await axios.delete(`${API_URL}/${id}`);
		fetchTodos();
	};

	const startEdit = (id, title) => {
		setEditId(id);
		setEditText(title);
	};

	const saveEdit = async () => {
		if (editText.trim()) {
			await updateTodo(editId, { title: editText });
			setEditId(null);
			setEditText('');
		}
	};

	const debouncedSearch = debounce((query) => setSearchQuery(query), 300);

	const handleSearchChange = (e) => {
		debouncedSearch(e.target.value);
	};

	const filteredTodos = todos
		.filter((todo) => todo.title.toLowerCase().includes(searchQuery.toLowerCase()))
		.sort((a, b) =>
			sortAlphabetical
				? a.title.localeCompare(b.title, undefined, { sensitivity: 'base' })
				: 0,
		);

	return (
		<Container maxWidth="sm" style={{ marginTop: '20px' }}>
			<Paper elevation={3} style={{ padding: '20px' }}>
				<Typography variant="h5" gutterBottom>
					Список дел (JSON Server)
				</Typography>

				<Box display="flex" mb={2}>
					<TextField
						label="Новое дело"
						value={newTodo}
						onChange={(e) => setNewTodo(e.target.value)}
						fullWidth
						variant="outlined"
					/>
					<Button
						variant="contained"
						color="primary"
						onClick={addTodo}
						style={{ ml: 1 }}
					>
						Добавить
					</Button>
				</Box>

				<TextField
					label="Поиск по фразе"
					onChange={handleSearchChange}
					fullWidth
					variant="outlined"
					mb={2}
				/>

				<Button
					variant="outlined"
					onClick={() => setSortAlphabetical(!sortAlphabetical)}
					fullWidth
					style={{ mb: 2 }}
				>
					{sortAlphabetical
						? 'Отключить сортировку по алфавиту'
						: 'Включить сортировку по алфавиту'}
				</Button>

				<List>
					{filteredTodos.map((todo) => (
						<ListItem
							key={todo.id}
							divider
							secondaryAction={
								<Stack direction="row" spacing={0.5}>
									<IconButton
										onClick={() => startEdit(todo.id, todo.title)}
									>
										<Edit />
									</IconButton>
									<IconButton onClick={() => deleteTodo(todo.id)}>
										<Delete />
									</IconButton>
								</Stack>
							}
						>
							<ListItemIcon>
								<Checkbox
									checked={todo.completed}
									onChange={(e) =>
										updateTodo(todo.id, {
											completed: e.target.checked,
										})
									}
								/>
							</ListItemIcon>
							{editId === todo.id ? (
								<Box display="flex" flexGrow={1}>
									<TextField
										value={editText}
										onChange={(e) => setEditText(e.target.value)}
										fullWidth
									/>
									<Button onClick={saveEdit} style={{ ml: 1 }}>
										Сохранить
									</Button>
								</Box>
							) : (
								<ListItemText primary={todo.title} />
							)}
						</ListItem>
					))}
				</List>
			</Paper>
		</Container>
	);
};
