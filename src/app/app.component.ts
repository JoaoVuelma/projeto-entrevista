import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatToolbarModule, MatIconModule, MatButtonModule],
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button>
        <mat-icon>menu</mat-icon>
      </button>
      <span>USUÁRIOS</span>
    </mat-toolbar>
    <main style="padding: 20px; background-color: #f5f5f5; min-height: calc(100vh - 64px);">
      <router-outlet></router-outlet>
    </main>
  `
})
export class AppComponent {}