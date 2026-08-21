import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  constructor() {}

  getCurrentProfile(): string {
    return localStorage.getItem('profile') || '';
  }

  setProfile(profile: string): void {
    localStorage.setItem('profile', profile);
  }

  isChild(): boolean {
    return this.getCurrentProfile() === 'Hijo';
  }

  isMom(): boolean {
    return this.getCurrentProfile() === 'Mamá';
  }

  isDad(): boolean {
    return this.getCurrentProfile() === 'Papá';
  }

}