import TodoItem from './TodoItem';

function TodoList({ todos, onToggle, onSupprimer }) {
    return (
        <ul>
            {todos.map(todo => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onSupprimer={onSupprimer}
                />
            ))}
        </ul>
    );
}

export default TodoList;
