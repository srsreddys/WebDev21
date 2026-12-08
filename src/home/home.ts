import { Component } from '@angular/core';
import { Nav } from './nav/nav';
import { Ad } from './ad/ad';
import { Treadingproduct } from './treadingproduct/treadingproduct';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-home',
  imports: [Nav, Ad, Treadingproduct, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
