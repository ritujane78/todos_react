function TodoRowItem(props){
    return (
        <tr onClick = {() => props.deleteTodo(props.todoNumber)}>
            <th scope='row'>{props.todoNumber}</th>
            <td>{props.todoDescription}</td>
            <td>{props.todoAsignee}</td>
        </tr>
    )      
}

export default TodoRowItem