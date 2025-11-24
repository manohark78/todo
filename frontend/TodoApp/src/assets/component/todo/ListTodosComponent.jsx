import {  useEffect, useState } from "react";
import { deleteTodoApi, getAllTodosApi } from "./api/TodoApiService";
import { useAuth } from "./security/AuthContext";
import { useNavigate } from "react-router-dom";


export default function ListTodosComponent() {


    const today = new Date();
    const targetDate = new Date(today.getFullYear() + 12, today.getMonth(), today.getDay());
    
    const [todos, setTodos] = useState([]);

    const authContext = useAuth();
    const username = authContext.username;

    useEffect(() => { retrieveAllTodos() }, []);

    // useEffect(() => { retrieveTodosById() }, []);

    function retrieveAllTodos() {

        getAllTodosApi()
        .then(response => {
            setTodos(response.data)
            console.log(response.data);
        }
        )
        .catch(error => console.log(error))
    }

    function deleteTodo(id) {
        deleteTodoApi(username, id)
            .then( () => retrieveAllTodos())
            .catch(error => console.log(error))
    }

    const navigate = useNavigate();

    function updateTodo(id) {

        console.log("update" + id);
        navigate(`/todo/${id}`);
    }

    function addNewTodo() {
        navigate(`/todo/-1`);
    }
    // function retrieveTodosById() {
    //     getTodoById(2)
    //         .then(response => setTodos(response.data))
    //         .catch(error => console.log(error));
    // }

    // function retrieveTodosByName('Manohar') {
    //     .then(response => setTodos(response.data))
    //     .catch(error => console.log(error));
    // }



    // const todos = [
    //     { id: 1, description: "Learn React", done: 'false' , targetDate: targetDate},
    //     { id: 2, description: "Learn AWS ", done: 'true', targetDate: targetDate },
    //     { id: 3, description: "Learn Java", done: 'false', targetDate: targetDate }]

    return (

        <div className="container" >
            Your Todos list
            <table className="table">
                <thead>
                    <tr>
                        <th>Description</th>
                        <th>Completed</th>
                        <th>Target Date</th>
                        <th>Update</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        todos.map(
                            todo => (
                                <tr key={todo.id}>
                                    <td>{todo.description}</td>
                                    <td>{todo.completed.toString()}</td>
                                    <td>{todo.targetDate.toString()}</td>
                                    <td><button className="btn btn-success"
                                                onClick={() =>updateTodo(todo.id)}>Update</button></td>
                                    <td><button className="btn btn-warning"
                                                onClick={() =>deleteTodo(todo.id)}>Delete</button></td>
                                </tr>
                            )
                        )
                    }
                </tbody>
            </table>
            <div>
                <button className="btn btn-success m-3" type="submit" onClick={addNewTodo}>Add New Todo</button>
            </div>

        </ div>
    );
}