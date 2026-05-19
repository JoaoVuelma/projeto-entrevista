import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { debounceTime, distinctUntilChanged, switchMap, catchError, tap } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { UserService, User } from '../../core/services/user.service';
import { UserModalComponent } from '../user-modal/user-modal.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatIconModule, MatButtonModule, MatInputModule, MatProgressSpinnerModule, MatDialogModule],
  template: `
    <div style="margin-bottom: 20px;">
      <p style="color: #666; font-size: 14px;">Usuários cadastrados</p>
      
      <mat-form-field appearance="outline" style="width: 100%; max-width: 600px;">
        <mat-icon matPrefix>search</mat-icon>
        <input matInput [formControl]="searchControl" placeholder="Pesquisar..." />
      </mat-form-field>
    </div>

    <div *ngIf="userService.loading()" style="display: flex; justify-content: center; margin-top: 50px;">
      <mat-spinner diameter="40"></mat-spinner>
    </div>
    
    <div *ngIf="userService.error()" style="color: red; text-align: center;">
      {{ userService.error() }}
    </div>

    <div style="display: flex; flex-direction: column; gap: 10px;" *ngIf="!userService.loading() && !userService.error()">
      <mat-card *ngFor="let user of userService.users()" style="display: flex; flex-direction: row; align-items: center; padding: 16px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <mat-icon style="margin-right: 16px; color: #666;">person</mat-icon>
        <div style="flex: 1; font-weight: bold;">{{ user.nome }}</div>
        <div style="flex: 2; color: #555;">{{ user.email }}</div>
        <button mat-icon-button (click)="openModal(user)">
          <mat-icon>edit</mat-icon>
        </button>
      </mat-card>
    </div>

    <button mat-fab color="warn" (click)="openModal()" style="position: fixed; bottom: 30px; right: 30px;">
      <mat-icon>add</mat-icon>
    </button>
  `
})
export class UserListComponent implements OnInit {
  userService = inject(UserService);
  dialog = inject(MatDialog);
  destroyRef = inject(DestroyRef);
  
  searchControl = new FormControl('');

  ngOnInit() {
    this.loadUsers();

    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      tap(() => this.userService.loading.set(true)),
      switchMap(term => this.userService.fetchUsers(term || '').pipe(
        catchError(() => {
          this.userService.error.set('Erro ao carregar usuários');
          this.userService.loading.set(false);
          return of([]);
        })
      )),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(users => {
      this.userService.users.set(users);
      this.userService.loading.set(false);
    });
  }

  loadUsers() {
    this.userService.fetchUsers().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(users => {
      this.userService.users.set(users);
      this.userService.loading.set(false);
    });
  }

  openModal(user?: User) {
    const dialogRef = this.dialog.open(UserModalComponent, {
      width: '700px',
      data: user || null
    });

    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result: any) => {
      if (result) this.loadUsers(); 
    });
  }
}