import { Component } from '@angular/core';
import { Global } from '../services/global';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  public globalService : Global;
  public showUserLogin = true;
  public userNameInput = new FormControl('');

  constructor(GlobalService : Global) { 
    this.globalService = GlobalService;
  }

  ngOnInit() {
    if (this.globalService.userName.length > 0) {
      this.showUserLogin = false;
    }
  }

  saveUserName() {
    if (this.userNameInput.value) {
      this.globalService.userName = this.userNameInput.value;
      this.showUserLogin = false;
    }
  }
}
