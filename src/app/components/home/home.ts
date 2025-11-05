import { Component } from '@angular/core';
import { Header } from '../header/header';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [Header, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
