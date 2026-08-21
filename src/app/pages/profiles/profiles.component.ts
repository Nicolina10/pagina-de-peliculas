import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProfileService } from 'src/app/services/profile.service';

@Component({
  selector: 'app-profiles',
  templateUrl: './profiles.component.html',
  styleUrls: ['./profiles.component.sass']
})

export class ProfilesComponent {

  constructor(
    private router: Router,
    private profileService: ProfileService,
  ){}

   selectProfile(profile: string): void {
    this.profileService.setProfile(profile);
    this.router.navigate(['/home']);
  }

}
