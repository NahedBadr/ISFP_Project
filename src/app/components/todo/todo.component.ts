import { Component, OnInit } from '@angular/core';
import { TODO } from '../../interfaces/todo';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css'],
})
export class TodoComponent implements OnInit {
  ngOnInit(): void {
    const saved = localStorage.getItem('todos');
    if (saved) this.todos = JSON.parse(saved);
  }
  todos: TODO[] = [];
  newTodo: string = '';

  addTodo() {
    // if (this.newTodo.trim()) {
    //   this.todos.push({ id: Date.now(), title: this.newTodo, done: false });
    //   this.newTodo = '';
    // }
    if (this.newTodo.trim()) {
      this.todos.push({ id: Date.now(), title: this.newTodo, done: false });
      this.newTodo = '';
      localStorage.setItem('todos', JSON.stringify(this.todos));
    }
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }
}
