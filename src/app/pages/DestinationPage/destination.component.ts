import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { Destination, Package, DestinationService } from '../../services/destination.service';

@Component({
  selector: 'app-destination',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './destination.component.html',
  styleUrls: ['./destination.component.css']
})
export class DestinationComponent implements OnInit {
  destinations: Destination[] = [];

  // filter state
  searchText = '';
  nearMe = false;
  userLat?: number;
  userLng?: number;
  showFilters = false;

  priceMin?: number;
  priceMax?: number;
  selectedRegion = '';
  selectedType = '';
  selectedDuration = '';
  selectedScope = '';

  constructor(private router: Router, private destinationService: DestinationService) { }

  ngOnInit() {
    this.destinations = this.destinationService.getDestinations();
  }

  get filteredDestinations(): Destination[] {
    let list = this.destinations;

    // search text
    if (this.searchText) {
      const lower = this.searchText.toLowerCase();
      list = list.filter((d: Destination) =>
        d.name.toLowerCase().includes(lower) ||
        d.tagline.toLowerCase().includes(lower) ||
        d.category?.toLowerCase().includes(lower) ||
        d.region?.toLowerCase().includes(lower)
      );
    }

    // price range
    if (this.priceMin != null) {
      list = list.filter((d: Destination) => d.price! >= this.priceMin!);
    }
    if (this.priceMax != null) {
      list = list.filter((d: Destination) => d.price! <= this.priceMax!);
    }

    // national/international scope
    if (this.selectedScope) {
      if (this.selectedScope === 'national') {
        list = list.filter((d: Destination) => d.name.includes('India'));
      } else if (this.selectedScope === 'international') {
        list = list.filter((d: Destination) => !d.name.includes('India'));
      }
    }

    // region filtering
    if (this.selectedRegion) {
      switch (this.selectedRegion) {
        case 'North India':
          list = list.filter(d => d.region === 'North India');
          break;
        case 'South India':
          list = list.filter(d => d.region === 'South India');
          break;
        case 'South Asia':
          list = list.filter(d => d.name.includes('Maldives') || d.region?.includes('India'));
          break;
        case 'Southeast Asia':
          list = list.filter((d: Destination) => d.region === 'Asia' && (d.name.includes('Indonesia') || d.name.includes('Thailand') || d.name.includes('Bali')));
          break;
        case 'East Asia':
          list = list.filter((d: Destination) => d.name.includes('Japan') || d.name.includes('Tokyo'));
          break;
        case 'Europe':
          list = list.filter((d: Destination) => d.region === 'Europe');
          break;
        case 'Australia':
          list = list.filter(d => d.region === 'Australia' || d.name.includes('Australia') || d.name.includes('Sydney'));
          break;
        default:
          list = list.filter((d: Destination) => d.region === this.selectedRegion);
      }
    }

    // type
    if (this.selectedType) {
      list = list.filter((d: Destination) => d.type === this.selectedType);
    }

    // duration
    if (this.selectedDuration) {
      list = list.filter((d: Destination) => d.duration === this.selectedDuration);
    }

    // near me
    if (this.nearMe && this.userLat != null && this.userLng != null) {
      list = list.filter((d: Destination) => {
        if (d.latitude == null || d.longitude == null) return false;
        const dist = this.distance(this.userLat!, this.userLng!, d.latitude!, d.longitude!);
        return dist <= 800;
      });
    }

    return list;
  }

  toggleNearMe() {
    this.nearMe = !this.nearMe;
    if (this.nearMe && (this.userLat == null || this.userLng == null)) {
      this.getUserLocation();
    }
  }

  toggleFilters() {
    this.showFilters = !this.showFilters;
  }

  resetFilters() {
    this.searchText = '';
    this.nearMe = false;
    this.priceMin = undefined;
    this.priceMax = undefined;
    this.selectedRegion = '';
    this.selectedType = '';
    this.selectedDuration = '';
    this.selectedScope = '';
  }

  goToPackageDetail(destId: number, pkgId: number) {
    this.router.navigate(['/destination', destId, 'package', pkgId]);
  }

  getPackageCardId(dest: Destination | null, pkg: Package): string {
    const destId = dest ? dest.id : 0;
    return `pkg-${destId}-${pkg.id}`;
  }

  getUserLocation() {
    if (!navigator.geolocation) {
      return;
    }
    navigator.geolocation.getCurrentPosition((pos: GeolocationPosition) => {
      this.userLat = pos.coords.latitude;
      this.userLng = pos.coords.longitude;
    });
  }

  distance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const toRad = (x: number) => x * Math.PI / 180;
    const R = 6371; // km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }
}
