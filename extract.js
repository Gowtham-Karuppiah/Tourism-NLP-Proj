const fs = require('fs');

const filePath = 'd:/Infosys_Intern/wanderlust-hub-5c1/src/app/pages/DestinationPage/destination.component.ts';
const lines = fs.readFileSync(filePath, 'utf8').split('\n');

const interfaces = lines.slice(6, 45).join('\n');
const data = lines.slice(77, 1457).join('\n');

const serviceContent = `import { Injectable } from '@angular/core';

${interfaces}

export { Package, ItineraryDay, Destination };

@Injectable({
  providedIn: 'root'
})
export class DestinationService {
  private destinations: Destination[] = ${data.replace('this.destinations = ', '').replace(/;\s*$/, '')};

  getDestinations(): Destination[] {
    return this.destinations;
  }

  getDestinationById(id: number): Destination | undefined {
    return this.destinations.find(d => d.id == id);
  }

  getPackageById(destId: number, pkgId: number): Package | undefined {
    const dest = this.getDestinationById(destId);
    return dest?.packages?.find(p => p.id == pkgId);
  }
}
`;

fs.writeFileSync('d:/Infosys_Intern/wanderlust-hub-5c1/src/app/services/destination.service.ts', serviceContent);

let newCompLines = [
    ...lines.slice(0, 6),
    "import { Destination, Package, ItineraryDay, DestinationService } from '../../services/destination.service';",
    ...lines.slice(45, 73),
    "  constructor(private sanitizer: DomSanitizer, private router: Router, private destinationService: DestinationService) { }",
    "",
    "  ngOnInit() {",
    "    this.destinations = this.destinationService.getDestinations();",
    "  }",
    ...lines.slice(1458)
];

fs.writeFileSync(filePath, newCompLines.join('\n'));
console.log("Extraction complete.");
