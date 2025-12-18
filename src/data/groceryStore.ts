export interface GroceryStore {
  id: string;
  name: string;
  address: string;
  'opening-hours': string;
  'ethnic group': string;
  'nearest bus route': string;
}

export const groceryStores: GroceryStore[] = [
  {
    id: 'east-asia-supermarket',
    name: 'East Asia Supermarket',
    address: '602 S 38th St, Tacoma, WA 98418',
    'opening-hours': 'Daily ~9:00 AM–8:00 PM',
    'ethnic group': 'East/Southeast Asian',
    'nearest bus route': 'Pierce Transit Route 54 (38th St–Portland) at S 38th St/Yakima and Tacoma Mall Transit Center',
  },
  {
    id: 'lucky-supermarket',
    name: 'Lucky Supermarket',
    address: '3820 Yakima Ave, Tacoma, WA 98418',
    'opening-hours': 'Daily ~9:00 AM–8:00 PM',
    'ethnic group': 'Pan-Asian (Vietnamese/Chinese/Southeast Asian)',
    'nearest bus route': 'Pierce Transit Route 54 at S 38th St & Yakima Ave',
  },
  {
    id: 'hong-kong-supermarket',
    name: 'Hong Kong Supermarket',
    address: '3828 Yakima Ave, Tacoma, WA 98418',
    'opening-hours': 'Daily ~9:30 AM–8:00 PM',
    'ethnic group': 'Chinese/Asian',
    'nearest bus route': 'Pierce Transit Route 54 at S 38th St & Yakima Ave',
  },
  {
    id: 'la-huerta-international-market',
    name: 'La Huerta International Market',
    address: '5605 Pacific Ave, Tacoma, WA 98408',
    'opening-hours': 'Daily ~8:30 AM–9:00 PM',
    'ethnic group': 'Mexican/Latin American',
    'nearest bus route': 'Pierce Transit Route 1 at Pacific Ave & S 56th St',
  },
  {
    id: 'lunas-mexican-market',
    name: "Luna's Mexican Market",
    address: '201 S 40th St, Tacoma, WA 98418',
    'opening-hours': 'Hours vary – see store site/Google listing',
    'ethnic group': 'Mexican',
    'nearest bus route': 'Pierce Transit Route 1 stop near 40th St & Pacific Ave',
  },
  {
    id: 'zamzam-international-halal-market',
    name: 'ZamZam International Halal Market',
    address: '5003 Tacoma Mall Blvd #102, Tacoma, WA 98409',
    'opening-hours': 'Typically ~10:00 AM–8:00 PM (verify; hours may vary)',
    'ethnic group': 'Middle Eastern / Afghan–Turkish–Persian halal',
    'nearest bus route': 'Pierce Transit routes 3, 52, 53, 54, 55, 56, 57 via Tacoma Mall Transit Center',
  },
  {
    id: 'gloria-african-store',
    name: 'Gloria African Store',
    address: '1335 E 42nd St, Tacoma, WA 98404',
    'opening-hours': 'Call for current hours',
    'ethnic group': 'African (West & East African goods)',
    'nearest bus route': 'Portland Ave E & E 40th area stops (Pierce Transit routes vary)',
  },
  {
    id: 'daniyah-middle-eastern-market-and-cafe',
    name: 'Daniyah Middle Eastern Market and Cafe',
    address: '6603 6th Ave, Tacoma, WA 98406',
    'opening-hours': 'Hours vary – see Google listing',
    'ethnic group': 'Middle Eastern',
    'nearest bus route': 'Pierce Transit routes 1, 10, 16, 28, 100, 595 at 6th Ave & Mildred St',
  },
  {
    id: 'h-mart-lakewood',
    name: 'H Mart Lakewood',
    address: '8720 S Tacoma Way, Lakewood, WA 98499',
    'opening-hours': 'Daily ~8:00 AM–9:00 PM',
    'ethnic group': 'Korean / Pan-Asian',
    'nearest bus route': 'Pierce Transit Routes 3 and 48 at S Tacoma Way & S 86th St',
  },
  {
    id: 'india-bazaar',
    name: 'India Bazaar',
    address: '8012 S Tacoma Way Ste 49, Lakewood, WA 98499',
    'opening-hours': 'Daily ~10:00 AM–8:00 PM (check listing)',
    'ethnic group': 'Indian / South Asian',
    'nearest bus route': 'Pierce Transit Route 3 near B&I Public Marketplace; Route 57 nearby',
  },
  {
    id: 'bah-diallo-african-import',
    name: 'BAH DIALLO African Import',
    address: '8510 S Tacoma Way, Tacoma, WA 98499',
    'opening-hours': 'Mon–Sat 10:00 AM–7:00 PM',
    'ethnic group': 'West African / African',
    'nearest bus route': 'Pierce Transit Route 3 at S Tacoma Way & 84th/86th',
  },
  {
    id: 'african-union-food-store',
    name: 'African Union Food Store',
    address: '10606 Bridgeport Way SW, Lakewood, WA 98499',
    'opening-hours': 'Mon–Sat 10:00 AM–8:00 PM; Sun 1:00 PM–8:00 PM',
    'ethnic group': 'African (pan-African groceries)',
    'nearest bus route': 'Pierce Transit Route 2 at Bridgeport Way & 106th St',
  },
];
