import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Users } from '../../models/user';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-details',
  imports: [CommonModule],
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.scss'
})
export class UserDetailsComponent {

  constructor(private api : ApiService, private route : ActivatedRoute, private router : Router) {
    this.route.params.subscribe(params => {
      console.log(params['id'])
      this.singleUserId = params['id']
    })
  }

  singleUser?: Users
  singleUserId = 0

  ngOnInit(){
    this.api.getUserId(this.singleUserId).subscribe((resp : any) => {
      console.log(resp)
      this.singleUser = resp
    })
  }

  goBack(){
    this.router.navigateByUrl('/home')
  }


}
