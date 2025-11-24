package com.example.todo.todo_app.controller;

import com.example.todo.todo_app.Todo;
import com.example.todo.todo_app.service.TodoService;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class TodoController {

    @Autowired
    private TodoService todoService;

    public TodoController(TodoService todoService) {
        this.todoService = todoService;
    }

    @GetMapping("/basicauth")
    public String basicAuthCheck(){
        return "Sucess";
    }

    @GetMapping("/todos")
    public List<Todo> getAllTodos() {
        return todoService.displayTodo();
    }

//    @GetMapping("/users/{username}/todos")
//    public List<Todo> getTodosByName(@PathVariable String username) {
//        return todoService.findByUsername(username);
//    }

    @GetMapping("/users/{username}/todos/{id}")
    public Todo getTodosById(@PathVariable int id) {
        return todoService.findById(id);
    }

    @DeleteMapping("/users/{username}/todos/{id}")
    public ResponseEntity<Void> deleteTodosById(@PathVariable String username, @PathVariable int id) {
        todoService.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/users/{username}/todos/{id}")
    public Todo updateTodosById(@PathVariable String username, @PathVariable int id, @RequestBody Todo todo) {
        todoService.updateTodo(todo);
        return todo;
    }

    @PostMapping("/users/{username}/todos")
    public Todo createTodos(@PathVariable String username, @RequestBody Todo todo) {
        Todo createdTodo = todoService.addTodo(username, todo.getDescription(), todo.getTargetDate(), todo.getCompleted());
        return createdTodo;
    }
}

