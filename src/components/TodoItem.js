function TodoItem({ todo, onToggle, onSupprimer }) {
    return (
        <li>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
            />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                {todo.text}
            </span>
            <button onClick={() => onSupprimer(todo.id)}>Supprimer</button>
        </li>
    );
}

export default TodoItem;
