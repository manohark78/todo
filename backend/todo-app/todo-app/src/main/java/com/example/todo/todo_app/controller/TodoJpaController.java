//package com.example.todo.todo_app.controller;
//
//import com.example.todo.todo_app.Todo;
//import com.example.todo.todo_app.service.TodoService;
//import com.example.todo.todo_app.todoRepository.TodoRepository;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/")
//@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
//public class TodoJpaController {
//
//    @Autowired
//    private TodoService todoService;
//
//    private TodoRepository todoRepository;
//
//    public TodoJpaController(TodoService todoService, TodoRepository todoRepository) {
//        this.todoService = todoService;
//        this.todoRepository = todoRepository;
//    }
//
//    @GetMapping("/basicauth")
//    public String basicAuthCheck(){
//        return "Sucess";
//    }
//
//    @GetMapping("/todos")
//    public List<Todo> getAllTodos() {
//        return todoService.displayTodo();
//    }
//
////    @GetMapping("/users/{username}/todos")
////    public List<Todo> getTodosByName(@PathVariable String username) {
////        return todoRepository.findByUsername(username);
////    }
//
////    @GetMapping("/users/{username}/todos/{id}")
////    public Todo getTodosById(@PathVariable Long id) {
//////        return todoService.findById(id);
////          return todoRepository.findById(id).get();
////    }
//
//    @GetMapping("/users/{username}/todos/{id}")
//    public ResponseEntity<Todo> getTodosById(@PathVariable Long id) {
//        return todoRepository.findById(id)
//                .map(ResponseEntity::ok)
//                .orElseGet(() -> ResponseEntity.notFound().build());
//    }
//
//
//    @DeleteMapping("/users/{username}/todos/{id}")
//    public ResponseEntity<Void> deleteTodosById(@PathVariable String username, @PathVariable Long id) {
////        todoService.deleteById(id);
//        todoRepository.deleteById(id);
//        return ResponseEntity.noContent().build();
//    }
//
//    @PutMapping("/users/{username}/todos/{id}")
//    public Todo updateTodosById(@PathVariable String username, @PathVariable Long id, @RequestBody Todo todo) {
////        todoService.updateTodo(todo);
//        todoRepository.save(todo);
//        return todo;
//    }
//
//    @PostMapping("/users/{username}/todos")
//    public Todo createTodos(@PathVariable String username, @RequestBody Todo todo) {
//
//        todo.setUsername(username);
//        todo.setId(null);
//        return todoRepository.save(todo);
////        Todo createdTodo = todoService.addTodo(username, todo.getDescription(), todo.getTargetDate(), todo.getCompleted());
////        return createdTodo;
//    }
//}
//
