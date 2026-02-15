import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginShareService {

  private messageSource = new BehaviorSubject<string[]>([]);
  currentMessage = this.messageSource.asObservable();

  changeMessage(message: string[]){
    localStorage.setItem('userDate', JSON.stringify(message));
    this.messageSource.next(message);
  }

  loadFromStorage(){
    const stored = localStorage.getItem('userDate');
    if(stored){
      this.messageSource.next(JSON.parse(stored));
    }
  }

  logout(){
    localStorage.removeItem('userDate');
    this.messageSource.next([]);
  }


}
