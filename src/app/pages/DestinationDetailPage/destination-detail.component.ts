import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DestinationService, Destination, Package, ItineraryDay } from '../../services/destination.service';

@Component({
    selector: 'app-destination-detail',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './destination-detail.component.html',
    styleUrls: ['./destination-detail.component.css']
})
export class DestinationDetailComponent implements OnInit {
    destination: Destination | undefined;
    travelPackage: Package | undefined;
    itinerary: ItineraryDay[] = [];

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private destinationService: DestinationService,
        private sanitizer: DomSanitizer
    ) { }

    ngOnInit(): void {
        this.route.paramMap.subscribe(params => {
            const destId = Number(params.get('destId'));
            const pkgId = Number(params.get('pkgId'));

            this.destination = this.destinationService.getDestinationById(destId);
            this.travelPackage = this.destinationService.getPackageById(destId, pkgId);

            if (!this.destination || !this.travelPackage) {
                this.router.navigate(['/destinations']); // fallback
            } else {
                this.itinerary = this.buildItinerary(this.travelPackage);
            }
        });
    }

    buildItinerary(pkg: Package): ItineraryDay[] {
        const days = Math.max(1, pkg.days || 1);
        const activities = pkg.activities || [];
        const perDay = Math.max(1, Math.ceil(activities.length / days));
        const itins: ItineraryDay[] = [];
        for (let i = 0; i < days; i++) {
            const start = i * perDay;
            const slice = activities.slice(start, start + perDay);
            if (slice.length === 0) {
                slice.push('Relax and enjoy the package inclusions');
            }
            itins.push({
                day: i + 1,
                title: `Day ${i + 1}`,
                activities: slice
            });
        }
        return itins;
    }

    bookNow() {
        if (this.destination && this.travelPackage) {
            this.router.navigate(['/booking'], {
                queryParams: {
                    destId: this.destination.id,
                    destName: this.destination.name,
                    pkgId: this.travelPackage.id,
                    pkgName: this.travelPackage.name,
                    price: this.travelPackage.price
                }
            });
        }
    }

    getSafeMapUrl(url?: string): SafeResourceUrl {
        return this.sanitizer.bypassSecurityTrustResourceUrl(url || '');
    }
}
