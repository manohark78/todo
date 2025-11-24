package com.example.todo.todo_app.service;



import com.example.todo.todo_app.Todo;
import org.springframework.stereotype.Service;


import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.function.Predicate;

@Service
public class TodoService {

    private static List<Todo> todos = new ArrayList<>();

    private static int todosCount =0;

    static{
        todos.add( new Todo(++todosCount, "Manohar", "Learn Java",
                LocalDate.now().plusYears(2), false));
        todos.add( new Todo(++todosCount, "Manohar", "Learn AWS",
                LocalDate.now().plusYears(1), true));
        todos.add( new Todo(++todosCount, "Manohar", "Get Spring Boot Certified",
                LocalDate.now().plusYears(2), false));
        todos.add( new Todo(++todosCount, "Manohar", "Advanced SQL",
                LocalDate.now().plusYears(1), true));
        todos.add( new Todo(++todosCount, "Manohar", "Learn python",
                LocalDate.now().plusYears(2), false));
    }

    public List<Todo> displayTodo() {
        return todos;
    }

//    public List<Todo> findByUsername(String username) {
//        Predicate<? super Todo> predicate =todo -> todo.getUsername().equalsIgnoreCase(username);
//        return todos.stream().filter(predicate).toList();
//    }

    public Todo findById(int id){
        Predicate<? super Todo> predicate = todo -> todo.getId()==id;
        Todo todo = todos.stream().filter(predicate).findFirst().get();
        return todo;
    }

    public Todo addTodo( String username, String description, LocalDate targetDate, boolean completed){
        Todo todo = new Todo(++todosCount, username, description, targetDate, completed);
        todos.add(todo);
        return todo;
    }

    public void deleteById(int id){
        Predicate<? super Todo> predicate = todo -> todo.getId() == id;
        todos.removeIf(predicate);
    }

    public void updateTodo(Todo todo){
        deleteById(todo.getId());
        todos.add(todo);
    }
}
