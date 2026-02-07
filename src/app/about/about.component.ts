import { Component } from '@angular/core';
@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  size = 200;
  initialYear = 2024;
  copyrightYear = 2025;
  developerName = 'Nannaphat C.';
  address = 'Samutsakhon, Thailand';
  telephone = '0931362148';

  displayContactInfo() {
    return 'Developer: ' + this.developerName + '\n' +
      'Address: ' + this.address + '\n' +
      'Telephone: ' + this.telephone;
  }
  aboutImageInfo() {
    return 'About Image - Size: ' + this.size + 'x' + (this.size * 0.8);
  }
  alertImageInfo() {
    alert(this.aboutImageInfo());
  }
}