import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { User, UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-user-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Editar usuário' : 'Adicionar novo usuário' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="userForm" style="display: flex; flex-direction: column; gap: 16px; margin-top: 10px;">
        
        <mat-form-field appearance="outline">
          <mat-label>Usuário (e-mail) *</mat-label>
          <input matInput formControlName="email" type="email">
          <mat-error *ngIf="userForm.get('email')?.invalid">E-mail inválido ou obrigatório</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Nome completo *</mat-label>
          <input matInput formControlName="nome">
          <mat-error *ngIf="userForm.get('nome')?.invalid">Nome é obrigatório</mat-error>
        </mat-form-field>

        <div style="display: flex; gap: 16px;">
          <mat-form-field appearance="outline" style="flex: 1;">
            <mat-label>CPF *</mat-label>
            <input matInput formControlName="cpf">
          </mat-form-field>

          <mat-form-field appearance="outline" style="flex: 1;">
            <mat-label>Número do telefone *</mat-label>
            <input matInput formControlName="telefone">
          </mat-form-field>

          <mat-form-field appearance="outline" style="width: 150px;">
            <mat-select formControlName="tipoTelefone">
              <mat-option value="CELULAR">CELULAR</mat-option>
              <mat-option value="FIXO">FIXO</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
        <small style="color: #1976d2;">O usuário receberá uma senha provisória para acesso ao sistema por SMS.</small>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="start" style="padding-bottom: 20px;">
      <button mat-flat-button color="primary" [disabled]="userForm.invalid" (click)="save()">SALVAR</button>
    </mat-dialog-actions>
  `
})
export class UserModalComponent implements OnInit {
  userForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    public dialogRef: MatDialogRef<UserModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: User | null
  ) {
    this.userForm = this.fb.group({
      id: [null],
      email: ['', [Validators.required, Validators.email]],
      nome: ['', Validators.required],
      cpf: ['', [Validators.required, Validators.pattern(/^\d{3}\.\d{3}\.\d{3}\-\d{2}$/)]],
      telefone: ['', Validators.required],
      tipoTelefone: ['CELULAR', Validators.required]
    });
  }

  ngOnInit() {
    if (this.data) {
      this.userForm.patchValue(this.data);
    }
  }

  save() {
    if (this.userForm.valid) {
      this.userService.saveUser(this.userForm.value).subscribe(() => {
        this.dialogRef.close(true);
      });
    }
  }
}