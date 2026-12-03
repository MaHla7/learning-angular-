// ng generate component servers  || ng g c servers.

import { Component } from '@angular/core';
import { Server } from '../../server/server';

@Component({
  //standalone: true,
  imports: [Server],
  selector: 'app-servers',
  styleUrl: './servers.css',
  templateUrl: './servers.html',
})
export class Servers {}
