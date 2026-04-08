import { Injectable, inject } from '@angular/core';
import { Todo } from '../model/todo.type';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TodosService {
  httpClient = inject(HttpClient)
  todoItems: Array<Todo> = []

  retrieveItems(){
    const url = 'https://jsonplaceholder.typicode.com/todos'
    return this.httpClient.get<Array<Todo>>(url);
  }

}
