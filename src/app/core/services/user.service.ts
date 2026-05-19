import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export interface User {
  id?: string;
  nome: string;
  email: string;
  cpf: string;
  telefone: string;
  tipoTelefone: 'CELULAR' | 'FIXO';
}

@Injectable({ providedIn: 'root' })
export class UserService {
  users = signal<User[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  private mockDatabase: User[] = [
    { id: '1', nome: 'Giana Sandrini', email: 'giana@attornatus.com.br', cpf: '000.000.000-00', telefone: '999999999', tipoTelefone: 'CELULAR' }
  ];

  fetchUsers(searchTerm: string = ''): Observable<User[]> {
    this.loading.set(true);
    this.error.set(null);

    return of(this.mockDatabase).pipe(
      delay(800),
      map(users => users.filter(u => u.nome.toLowerCase().includes(searchTerm.toLowerCase())))
    );
  }

  saveUser(user: User): Observable<User> {
    if (user.id) {
      const index = this.mockDatabase.findIndex(u => u.id === user.id);
      this.mockDatabase[index] = user;
    } else {
      user.id = Math.random().toString(36).substring(2, 9);
      this.mockDatabase.push(user);
    }
    return of(user).pipe(delay(500));
  }
}