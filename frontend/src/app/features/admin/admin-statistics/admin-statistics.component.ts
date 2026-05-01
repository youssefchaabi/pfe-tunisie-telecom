import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-admin-statistics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-statistics.component.html',
  styleUrls: ['./admin-statistics.component.scss']
})
export class AdminStatisticsComponent {
  powerBiUrl: SafeResourceUrl;
  
  constructor(private sanitizer: DomSanitizer) {
    // URL de votre dashboard Power BI
    const url = 'https://app.powerbi.com/view?r=eyJrIjoiOTRkNzg0MzMtMmUxYS00OTEwLWExNTAtMzc5MmI3MjZiNmE5IiwidCI6ImRiZDY2NjRkLTRlYjktNDZlYi05OWQ4LTVjNDNiYTE1M2M2MSIsImMiOjl9';
    this.powerBiUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
