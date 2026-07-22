export interface CityGeoPoint {
  id: string;
  name: string;
  lat: number;
  lng: number;
  value?: number;
  type?: string;
  details?: string;
}

export interface ConstructionSite extends CityGeoPoint {
  pm10Contribution: number;
  status: 'Active' | 'Paused';
  permitStatus: 'Active' | 'Expired';
  mitigationSprinklers: boolean;
  violationsCount: number;
}

export interface IndustrialZone extends CityGeoPoint {
  so2Contribution: number;
  status: 'Operational' | 'Closed' | 'Under Inspection';
  type: string;
}

export interface Hotspot extends CityGeoPoint {
  confidence: number;
  source: 'Biomass Burning' | 'Forest Fire' | 'Industrial Flaring';
}

export interface TrafficSegment {
  id: string;
  coords: [number, number][];
  density: 'Low' | 'Medium' | 'High';
  speedKmh: number;
}

export interface WeatherData {
  temp: number;
  humidity: number;
  windSpeed: number;
  windDir: number; // degrees
  rainfall: number;
  pressure: number;
}

export interface Pollutants {
  pm25: number;
  pm10: number;
  co: number;
  so2: number;
  no2: number;
  o3: number;
}

export interface WardData {
  id: string;
  name: string;
  aqi: number;
  pm25: number;
  pm10: number;
  populationDensity: number; // people/km2
  hospitalsCount: number;
  schoolsCount: number;
}

export interface CityData {
  name: string;
  center: [number, number];
  aqi: number;
  pollutants: Pollutants;
  weather: WeatherData;
  sourceAttribution: {
    construction: number;
    traffic: number;
    industrial: number;
    garbage: number;
    natural: number;
  };
  wards: WardData[];
  constructionSites: ConstructionSite[];
  industrialZones: IndustrialZone[];
  hotspots: Hotspot[];
  trafficSegments: TrafficSegment[];
  hospitals: CityGeoPoint[];
  schools: CityGeoPoint[];
}

export const CITIES: Record<string, CityData> = {
  Delhi: {
    name: 'Delhi',
    center: [28.6139, 77.2090],
    aqi: 312,
    pollutants: { pm25: 245, pm10: 380, co: 2.8, so2: 18, no2: 68, o3: 45 },
    weather: { temp: 31, humidity: 72, windSpeed: 8, windDir: 290, rainfall: 0, pressure: 1008 },
    sourceAttribution: { construction: 42, traffic: 28, industrial: 15, garbage: 9, natural: 6 },
    wards: [
      { id: 'dl-1', name: 'Dwarka', aqi: 280, pm25: 220, pm10: 340, populationDensity: 12000, hospitalsCount: 3, schoolsCount: 8 },
      { id: 'dl-2', name: 'Connaught Place', aqi: 340, pm25: 270, pm10: 410, populationDensity: 8000, hospitalsCount: 2, schoolsCount: 4 },
      { id: 'dl-3', name: 'Rohini', aqi: 295, pm25: 235, pm10: 360, populationDensity: 18000, hospitalsCount: 4, schoolsCount: 12 },
      { id: 'dl-4', name: 'Okhla', aqi: 365, pm25: 295, pm10: 450, populationDensity: 22000, hospitalsCount: 5, schoolsCount: 6 },
      { id: 'dl-5', name: 'Karol Bagh', aqi: 320, pm25: 250, pm10: 390, populationDensity: 25000, hospitalsCount: 1, schoolsCount: 9 },
      { id: 'dl-6', name: 'Vasant Kunj', aqi: 220, pm25: 170, pm10: 270, populationDensity: 6000, hospitalsCount: 3, schoolsCount: 11 },
      { id: 'dl-7', name: 'Shahdara', aqi: 345, pm25: 275, pm10: 420, populationDensity: 28000, hospitalsCount: 2, schoolsCount: 7 }
    ],
    constructionSites: [
      { id: 'c-1', name: 'Metro Phase IV Site 12', lat: 28.6250, lng: 77.2150, pm10Contribution: 45, status: 'Active', permitStatus: 'Active', mitigationSprinklers: false, violationsCount: 2, details: 'Active excavation. Deficient water sprinkling.' },
      { id: 'c-2', name: 'Commercial Complex Sec 21', lat: 28.5850, lng: 77.1850, pm10Contribution: 38, status: 'Active', permitStatus: 'Expired', mitigationSprinklers: true, violationsCount: 4, details: 'Expired environmental permit. Water sprinkling operational.' },
      { id: 'c-3', name: 'Highway Flyover Junction Okhla', lat: 28.5550, lng: 77.2650, pm10Contribution: 55, status: 'Active', permitStatus: 'Active', mitigationSprinklers: false, violationsCount: 1, details: 'Major dust emissions. Heavy truck movements loading debris.' },
      { id: 'c-4', name: 'Residential Towers Sector 9', lat: 28.6350, lng: 77.0850, pm10Contribution: 22, status: 'Paused', permitStatus: 'Active', mitigationSprinklers: true, violationsCount: 0, details: 'Temporarily halted due to dust threshold exceedance.' }
    ],
    industrialZones: [
      { id: 'i-1', name: 'Okhla Industrial Area Ph III', lat: 28.5350, lng: 77.2750, so2Contribution: 32, status: 'Operational', type: 'Chemical & Metal' },
      { id: 'i-2', name: 'Mayapuri Industrial Area Phase II', lat: 28.6300, lng: 77.1250, so2Contribution: 45, status: 'Operational', type: 'Scrap & Lead Smelting' },
      { id: 'i-3', name: 'Narela Industrial Cluster', lat: 28.8400, lng: 77.0950, so2Contribution: 28, status: 'Operational', type: 'Plastic & Footwear' }
    ],
    hotspots: [
      { id: 'h-1', name: 'Landfill Site Ghazipur', lat: 28.6230, lng: 77.3270, confidence: 92, source: 'Biomass Burning', details: 'Spontaneous combustion detected. Active smoke column.' },
      { id: 'h-2', name: 'Narela Stubble Burning Hotspot', lat: 28.8550, lng: 77.1300, confidence: 85, source: 'Biomass Burning', details: 'Agricultural residue fire. High wind dispersion towards south.' }
    ],
    trafficSegments: [
      { id: 't-1', coords: [[28.6250, 77.2000], [28.6250, 77.2300], [28.6139, 77.2090]], density: 'High', speedKmh: 12 },
      { id: 't-2', coords: [[28.5350, 77.2500], [28.5550, 77.2650], [28.5850, 77.2500]], density: 'High', speedKmh: 15 },
      { id: 't-3', coords: [[28.6350, 77.0850], [28.6350, 77.1250], [28.6300, 77.1850]], density: 'Medium', speedKmh: 28 },
      { id: 't-4', coords: [[28.5850, 77.1850], [28.6139, 77.2090]], density: 'Low', speedKmh: 45 }
    ],
    hospitals: [
      { id: 'hos-1', name: 'AIIMS New Delhi', lat: 28.5672, lng: 77.2100 },
      { id: 'hos-2', name: 'Safdarjung Hospital', lat: 28.5690, lng: 77.2070 },
      { id: 'hos-3', name: 'Fortis Flt Lt Rajan Dhall', lat: 28.5332, lng: 77.1593 }
    ],
    schools: [
      { id: 'sch-1', name: 'Delhi Public School, R.K. Puram', lat: 28.5684, lng: 77.1802 },
      { id: 'sch-2', name: 'Sanskriti School, Chanakyapuri', lat: 28.5991, lng: 77.1824 },
      { id: 'sch-3', name: 'St. Columba\'s School', lat: 28.6268, lng: 77.2078 }
    ]
  },
  Mumbai: {
    name: 'Mumbai',
    center: [19.0760, 72.8777],
    aqi: 135,
    pollutants: { pm25: 78, pm10: 145, co: 1.2, so2: 12, no2: 34, o3: 31 },
    weather: { temp: 29, humidity: 88, windSpeed: 14, windDir: 230, rainfall: 5, pressure: 1005 },
    sourceAttribution: { construction: 35, traffic: 30, industrial: 20, garbage: 5, natural: 10 },
    wards: [
      { id: 'mum-1', name: 'Colaba', aqi: 110, pm25: 60, pm10: 120, populationDensity: 15000, hospitalsCount: 2, schoolsCount: 5 },
      { id: 'mum-2', name: 'Bandra West', aqi: 125, pm25: 72, pm10: 135, populationDensity: 19000, hospitalsCount: 3, schoolsCount: 8 },
      { id: 'mum-3', name: 'Chembur', aqi: 190, pm25: 115, pm10: 210, populationDensity: 24000, hospitalsCount: 4, schoolsCount: 10 },
      { id: 'mum-4', name: 'Andheri East', aqi: 155, pm25: 90, pm10: 165, populationDensity: 28000, hospitalsCount: 5, schoolsCount: 12 }
    ],
    constructionSites: [
      { id: 'c-mum-1', name: 'Coastal Road Project Sec 3', lat: 19.0150, lng: 72.8100, pm10Contribution: 40, status: 'Active', permitStatus: 'Active', mitigationSprinklers: true, violationsCount: 0 },
      { id: 'c-mum-2', name: 'Metro Line 3 Site Bandra', lat: 19.0550, lng: 72.8400, pm10Contribution: 35, status: 'Active', permitStatus: 'Active', mitigationSprinklers: false, violationsCount: 1 }
    ],
    industrialZones: [
      { id: 'i-mum-1', name: 'Trombay Refineries', lat: 19.0020, lng: 72.9050, so2Contribution: 58, status: 'Operational', type: 'Petrochemical' },
      { id: 'i-mum-2', name: 'Kanjurmarg Waste Hub', lat: 19.1300, lng: 72.9400, so2Contribution: 15, status: 'Operational', type: 'Recycling' }
    ],
    hotspots: [],
    trafficSegments: [
      { id: 't-mum-1', coords: [[19.0760, 72.8777], [19.0550, 72.8400], [19.0150, 72.8100]], density: 'High', speedKmh: 14 }
    ],
    hospitals: [
      { id: 'hos-mum-1', name: 'KEM Hospital Parel', lat: 19.0025, lng: 72.8420 }
    ],
    schools: [
      { id: 'sch-mum-1', name: 'Cathedral & John Connon', lat: 18.9372, lng: 72.8335 }
    ]
  },
  Bengaluru: {
    name: 'Bengaluru',
    center: [12.9716, 77.5946],
    aqi: 94,
    pollutants: { pm25: 42, pm10: 88, co: 0.9, so2: 8, no2: 24, o3: 28 },
    weather: { temp: 24, humidity: 65, windSpeed: 12, windDir: 90, rainfall: 0, pressure: 1012 },
    sourceAttribution: { construction: 38, traffic: 40, industrial: 8, garbage: 4, natural: 10 },
    wards: [
      { id: 'blr-1', name: 'Indiranagar', aqi: 85, pm25: 38, pm10: 78, populationDensity: 9000, hospitalsCount: 2, schoolsCount: 6 },
      { id: 'blr-2', name: 'Whitefield', aqi: 120, pm25: 58, pm10: 110, populationDensity: 11000, hospitalsCount: 4, schoolsCount: 9 },
      { id: 'blr-3', name: 'Koramangala', aqi: 90, pm25: 40, pm10: 84, populationDensity: 14000, hospitalsCount: 3, schoolsCount: 8 }
    ],
    constructionSites: [
      { id: 'c-blr-1', name: 'Metro Phase 2A ORR Line', lat: 12.9450, lng: 77.6950, pm10Contribution: 42, status: 'Active', permitStatus: 'Active', mitigationSprinklers: true, violationsCount: 1 }
    ],
    industrialZones: [
      { id: 'i-blr-1', name: 'Peenya Industrial Area', lat: 13.0300, lng: 77.5250, so2Contribution: 25, status: 'Operational', type: 'Engineering & Auto' }
    ],
    hotspots: [],
    trafficSegments: [
      { id: 't-blr-1', coords: [[12.9716, 77.5946], [12.9450, 77.6250], [12.9450, 77.6950]], density: 'High', speedKmh: 9 }
    ],
    hospitals: [
      { id: 'hos-blr-1', name: 'Manipal Hospital Hal Road', lat: 12.9592, lng: 77.6441 }
    ],
    schools: [
      { id: 'sch-blr-1', name: 'Bishop Cotton Boys School', lat: 12.9710, lng: 77.5990 }
    ]
  },
  Chennai: {
    name: 'Chennai',
    center: [13.0827, 80.2707],
    aqi: 85,
    pollutants: { pm25: 38, pm10: 74, co: 0.8, so2: 9, no2: 20, o3: 25 },
    weather: { temp: 32, humidity: 82, windSpeed: 16, windDir: 140, rainfall: 0, pressure: 1009 },
    sourceAttribution: { construction: 28, traffic: 32, industrial: 25, garbage: 5, natural: 10 },
    wards: [
      { id: 'chn-1', name: 'Adyar', aqi: 75, pm25: 32, pm10: 68, populationDensity: 8000, hospitalsCount: 1, schoolsCount: 5 },
      { id: 'chn-2', name: 'T Nagar', aqi: 110, pm25: 52, pm10: 98, populationDensity: 22000, hospitalsCount: 3, schoolsCount: 7 }
    ],
    constructionSites: [],
    industrialZones: [
      { id: 'i-chn-1', name: 'Ennore Thermal Power Zone', lat: 13.2100, lng: 80.3200, so2Contribution: 65, status: 'Operational', type: 'Coal & Power' }
    ],
    hotspots: [],
    trafficSegments: [],
    hospitals: [],
    schools: []
  },
  Hyderabad: {
    name: 'Hyderabad',
    center: [17.3850, 78.4867],
    aqi: 115,
    pollutants: { pm25: 62, pm10: 112, co: 1.1, so2: 11, no2: 28, o3: 33 },
    weather: { temp: 28, humidity: 55, windSpeed: 9, windDir: 110, rainfall: 0, pressure: 1011 },
    sourceAttribution: { construction: 38, traffic: 34, industrial: 18, garbage: 4, natural: 6 },
    wards: [
      { id: 'hyd-1', name: 'Gachibowli', aqi: 98, pm25: 52, pm10: 95, populationDensity: 7000, hospitalsCount: 2, schoolsCount: 8 },
      { id: 'hyd-2', name: 'Charminar', aqi: 145, pm25: 84, pm10: 140, populationDensity: 32000, hospitalsCount: 3, schoolsCount: 9 }
    ],
    constructionSites: [],
    industrialZones: [],
    hotspots: [],
    trafficSegments: [],
    hospitals: [],
    schools: []
  },
  Kolkata: {
    name: 'Kolkata',
    center: [22.5726, 88.3639],
    aqi: 198,
    pollutants: { pm25: 125, pm10: 220, co: 1.9, so2: 16, no2: 44, o3: 38 },
    weather: { temp: 29, humidity: 85, windSpeed: 7, windDir: 180, rainfall: 12, pressure: 1007 },
    sourceAttribution: { construction: 30, traffic: 35, industrial: 22, garbage: 8, natural: 5 },
    wards: [
      { id: 'kol-1', name: 'Salt Lake', aqi: 140, pm25: 85, pm10: 155, populationDensity: 11000, hospitalsCount: 3, schoolsCount: 7 },
      { id: 'kol-2', name: 'Howrah', aqi: 245, pm25: 160, pm10: 280, populationDensity: 35000, hospitalsCount: 4, schoolsCount: 11 }
    ],
    constructionSites: [],
    industrialZones: [],
    hotspots: [],
    trafficSegments: [],
    hospitals: [],
    schools: []
  },
  Bhubaneswar: {
    name: 'Bhubaneswar',
    center: [20.2961, 85.8245],
    aqi: 105,
    pollutants: { pm25: 55, pm10: 98, co: 0.9, so2: 7, no2: 18, o3: 26 },
    weather: { temp: 30, humidity: 78, windSpeed: 11, windDir: 190, rainfall: 2, pressure: 1010 },
    sourceAttribution: { construction: 32, traffic: 28, industrial: 20, garbage: 5, natural: 15 },
    wards: [
      { id: 'bbs-1', name: 'Patia', aqi: 95, pm25: 48, pm10: 88, populationDensity: 6000, hospitalsCount: 2, schoolsCount: 5 },
      { id: 'bbs-2', name: 'Old Town', aqi: 120, pm25: 64, pm10: 112, populationDensity: 14000, hospitalsCount: 1, schoolsCount: 4 }
    ],
    constructionSites: [],
    industrialZones: [],
    hotspots: [],
    trafficSegments: [],
    hospitals: [],
    schools: []
  }
};

export const HEALTH_TRANSLATIONS: Record<string, Record<string, string>> = {
  English: {
    risk: 'Health Risk Level',
    exposure: 'Personal AQI Exposure',
    outdoor: 'Outdoor Activity Advisory',
    indoor: 'Indoor Recommendations',
    mask: 'Mask Recommendation',
    exercise: 'Exercise Advisory',
    school: 'School Advisory',
    alert: 'Emergency Alert Threshold'
  },
  Hindi: {
    risk: 'स्वास्थ्य जोखिम स्तर',
    exposure: 'व्यक्तिगत एक्यूआई एक्सपोजर',
    outdoor: 'बाहरी गतिविधि सलाह',
    indoor: 'इनडोर सिफारिशें',
    mask: 'मास्क की सलाह',
    exercise: 'व्यायाम सलाह',
    school: 'स्कूल सलाह',
    alert: 'आपातकालीन चेतावनी सीमा'
  },
  Marathi: {
    risk: 'आरोग्य जोखीम पातळी',
    exposure: 'वैयक्तिक AQI धोका',
    outdoor: 'मैदानी क्रियाकलाप सल्ला',
    indoor: 'घरातील शिफारसी',
    mask: 'मास्क वापरण्याचा सल्ला',
    exercise: 'व्यायाम सल्ला',
    school: 'शाळा सल्ला',
    alert: 'अतिदक्षतेचा इशारा'
  },
  Tamil: {
    risk: 'சுகாதார ஆபத்து நிலை',
    exposure: 'தனிப்பட்ட AQI பாதிப்பு',
    outdoor: 'வெளிப்புற நடவடிக்கை அறிவுரை',
    indoor: 'உட்புற பரிந்துரைகள்',
    mask: 'முகமூடி பரிந்துரை',
    exercise: 'உடற்பயிற்சி அறிவுரை',
    school: 'பள்ளி அறிவுரை',
    alert: 'அவசரகால எச்சரிக்கை வரம்பு'
  },
  Telugu: {
    risk: 'ఆరోగ్య ప్రమాద స్థాయి',
    exposure: 'వ్యక్తిగత AQI ఎక్స్పోజర్',
    outdoor: 'బాహ్య కార్యాచరణ సలహా',
    indoor: 'ఇండోర్ సిఫార్సులు',
    mask: 'మాస్క్ సిఫార్సు',
    exercise: 'వ్యాయామ సలహా',
    school: 'పాఠశాల సలహా',
    alert: 'అత్యవసర హెచ్చరిక పరిమితి'
  },
  Kannada: {
    risk: 'ಆರೋಗ್ಯ ಅಪಾಯದ ಮಟ್ಟ',
    exposure: 'ವೈಯಕ್ತಿಕ AQI ಮಾನ್ಯತೆ',
    outdoor: 'ಹೊರಾಂಗಣ ಚಟುವಟಿಕೆ ಸಲಹೆ',
    indoor: 'ಒಳಾಂಗಣ ಶಿಫಾರಸುಗಳು',
    mask: 'ಮಾಸ್ಕ್ ಶಿಫಾರಸು',
    exercise: 'ವ್ಯಾಯಾಮ ಸಲಹೆ',
    school: 'ಶಾಲೆ ಸಲಹೆ',
    alert: 'ತುರ್ತು ಎಚ್ಚರಿಕೆ ಮಿತಿ'
  },
  Bengali: {
    risk: 'স্বাস্থ্য ঝুঁকি স্তর',
    exposure: 'ব্যক্তিগত একিউআই এক্সপোজার',
    outdoor: 'বহিরঙ্গন কার্যকলাপ পরামর্শ',
    indoor: 'অভ্যন্তরীণ সুপারিশ',
    mask: 'মাস্ক পরার পরামর্শ',
    exercise: 'ব্যায়াম পরামর্শ',
    school: 'স্কুল পরামর্শ',
    alert: 'জরুরী সতর্কতা সীমা'
  }
};
