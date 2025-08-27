import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Users } from '../models/user';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  constructor(private api : ApiService) { }

  allUsers: Users[] = []
  usersArr : Users[] = []
  searchText?: string

  ngOnInit(){
    this.api.getUsers().subscribe((resp : any) => {
      console.log(resp)
      this.usersArr = resp.users
      this.allUsers = resp.users
    })
  }
  
  search() {
    if(!this.searchText){
      this.usersArr = this.allUsers
    }

    else{
      this.usersArr = this.allUsers.filter((user: Users) => 
        (user.firstName?.toLowerCase().includes(this.searchText?.toLowerCase() || '')) ||
        (user.lastName?.toLowerCase().includes(this.searchText?.toLowerCase() || ''))
      )
    }
  }

}
