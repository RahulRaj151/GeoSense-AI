import React, { createContext, useContext, useState, useEffect } from 'react';
import { CITIES, CityData, ConstructionSite, IndustrialZone, Hotspot } from '../utils/mockData';

// User Role Definition
export type UserRole = 'Admin' | 'Citizen' | 'Government';

// Citizen Profile Definition
export interface CitizenProfile {
  age: number;
  gender: string;
  medicalHistory: {
    asthma: boolean;
    copd: boolean;
    heartDisease: boolean;
    pregnancy: boolean;
  };
  occupation: string;
  location: string;
  language: string;
}

// Inspection Item
export interface InspectionTask {
  id: string;
  name: string;
  type: 'Construction' | 'Industrial' | 'Hotspot';
  lat: number;
  lng: number;
  priorityScore: number;
  reason: string;
  permitStatus: string;
  evidence: {
    photoUrl: string;
    satelliteLog: string;
    historicalViolations: number;
  };
}

// Chat Message
export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

// Context Properties
interface SimulationContextProps {
  currentCityName: string;
  currentCity: CityData;
  setCurrentCityName: (name: string) => void;
  viewLevel: 'city' | 'zone' | 'ward' | 'street';
  setViewLevel: (level: 'city' | 'zone' | 'ward' | 'street') => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  
  // Map Layer Toggles
  layers: {
    aqiHeatmap: boolean;
    pollutionDensity: boolean;
    industrialZones: boolean;
    constructionSites: boolean;
    trafficDensity: boolean;
    satellites: boolean;
    weatherLayer: boolean;
    windFlow: boolean;
    hospitals: boolean;
    schools: boolean;
    populationDensity: boolean;
  };
  toggleLayer: (layerKey: string) => void;

  // Policy Simulator levers
  policies: {
    banDieselTrucks: boolean;
    increaseEvBuses: boolean;
    stopConstruction: boolean;
    closeIndustries: boolean;
    increaseMetro: boolean;
    plantTrees: boolean;
  };
  togglePolicy: (policyKey: string) => void;
  resetPolicies: () => void;

  // Recalculated dynamic values after policy application
  simulatedAqi: number;
  simulatedPollutants: {
    pm25: number;
    pm10: number;
    co: number;
    so2: number;
    no2: number;
    o3: number;
  };
  simulatedAttribution: {
    construction: number;
    traffic: number;
    industrial: number;
    garbage: number;
    natural: number;
  };

  // Urban Digital Twin state
  timelineStep: '8 AM' | '10 AM' | '2 PM' | '6 PM';
  setTimelineStep: (step: '8 AM' | '10 AM' | '2 PM' | '6 PM') => void;

  // Citizen Profile
  citizenProfile: CitizenProfile;
  updateCitizenProfile: (profile: Partial<CitizenProfile>) => void;
  citizenHealthReport: {
    healthRisk: 'Low' | 'Moderate' | 'High' | 'Severe' | 'Hazardous';
    exposureIndex: number;
    outdoorAdvisory: string;
    indoorAdvisory: string;
    maskRecommendation: string;
    exerciseAdvisory: string;
    schoolAdvisory: string;
  };

  // Government Enforcement
  inspections: InspectionTask[];
  optimizedRoute: [number, number][]; // Coordinates to draw on map
  triggerInspectionAction: (id: string, action: 'pause' | 'close' | 'warn') => void;

  // AI Copilot
  chatMessages: ChatMessage[];
  sendCopilotMessage: (text: string) => void;
  clearChat: () => void;
}

const SimulationContext = createContext<SimulationContextProps | undefined>(undefined);

export const SimulationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentCityName, setCurrentCityName] = useState<string>('Delhi');
  const [viewLevel, setViewLevel] = useState<'city' | 'zone' | 'ward' | 'street'>('city');
  const [userRole, setUserRole] = useState<UserRole>('Government');
  const [timelineStep, setTimelineStep] = useState<'8 AM' | '10 AM' | '2 PM' | '6 PM'>('10 AM');

  // Map Toggles state
  const [layers, setLayers] = useState({
    aqiHeatmap: true,
    pollutionDensity: true,
    industrialZones: true,
    constructionSites: true,
    trafficDensity: true,
    satellites: true,
    weatherLayer: false,
    windFlow: true,
    hospitals: true,
    schools: true,
    populationDensity: false,
  });

  const toggleLayer = (layerKey: string) => {
    setLayers((prev) => ({ ...prev, [layerKey]: !prev[layerKey as keyof typeof prev] }));
  };

  // Policies levers
  const [policies, setPolicies] = useState({
    banDieselTrucks: false,
    increaseEvBuses: false,
    stopConstruction: false,
    closeIndustries: false,
    increaseMetro: false,
    plantTrees: false,
  });

  const togglePolicy = (policyKey: string) => {
    setPolicies((prev) => ({ ...prev, [policyKey]: !prev[policyKey as keyof typeof prev] }));
  };

  const resetPolicies = () => {
    setPolicies({
      banDieselTrucks: false,
      increaseEvBuses: false,
      stopConstruction: false,
      closeIndustries: false,
      increaseMetro: false,
      plantTrees: false,
    });
  };

  const baseCityData = CITIES[currentCityName] || CITIES.Delhi;

  // Simulated AQI and Pollutants calculation logic
  const [simulatedAqi, setSimulatedAqi] = useState(baseCityData.aqi);
  const [simulatedPollutants, setSimulatedPollutants] = useState(baseCityData.pollutants);
  const [simulatedAttribution, setSimulatedAttribution] = useState(baseCityData.sourceAttribution);

  useEffect(() => {
    const base = CITIES[currentCityName] || CITIES.Delhi;
    let aqiModifier = 0;
    let pm25Mod = 1.0;
    let pm10Mod = 1.0;
    let coMod = 1.0;
    let so2Mod = 1.0;
    let no2Mod = 1.0;

    let attr = { ...base.sourceAttribution };

    if (policies.banDieselTrucks) {
      aqiModifier -= 32;
      pm25Mod -= 0.15;
      no2Mod -= 0.25;
      attr.traffic = Math.max(5, attr.traffic - 10);
    }
    if (policies.increaseEvBuses) {
      aqiModifier -= 15;
      pm25Mod -= 0.08;
      coMod -= 0.12;
      attr.traffic = Math.max(5, attr.traffic - 5);
    }
    if (policies.stopConstruction) {
      aqiModifier -= 45;
      pm10Mod -= 0.35;
      attr.construction = Math.max(5, attr.construction - 18);
    }
    if (policies.closeIndustries) {
      aqiModifier -= 38;
      so2Mod -= 0.40;
      no2Mod -= 0.15;
      attr.industrial = Math.max(2, attr.industrial - 10);
    }
    if (policies.increaseMetro) {
      aqiModifier -= 12;
      pm25Mod -= 0.05;
      attr.traffic = Math.max(5, attr.traffic - 4);
    }
    if (policies.plantTrees) {
      aqiModifier -= 8;
      pm25Mod -= 0.04;
      pm10Mod -= 0.04;
    }

    // Normalize source attribution percentages to sum to 100%
    const totalAttr = attr.construction + attr.traffic + attr.industrial + attr.garbage + attr.natural;
    attr.construction = Math.round((attr.construction / totalAttr) * 100);
    attr.traffic = Math.round((attr.traffic / totalAttr) * 100);
    attr.industrial = Math.round((attr.industrial / totalAttr) * 100);
    attr.garbage = Math.round((attr.garbage / totalAttr) * 100);
    attr.natural = 100 - (attr.construction + attr.traffic + attr.industrial + attr.garbage);

    const calculatedAqi = Math.max(35, Math.round(base.aqi + aqiModifier));
    
    setSimulatedAqi(calculatedAqi);
    setSimulatedAttribution(attr);
    setSimulatedPollutants({
      pm25: Math.max(5, Math.round(base.pollutants.pm25 * pm25Mod)),
      pm10: Math.max(10, Math.round(base.pollutants.pm10 * pm10Mod)),
      co: Math.max(0.1, Number((base.pollutants.co * coMod).toFixed(1))),
      so2: Math.max(1, Math.round(base.pollutants.so2 * so2Mod)),
      no2: Math.max(2, Math.round(base.pollutants.no2 * no2Mod)),
      o3: base.pollutants.o3,
    });
  }, [policies, currentCityName]);

  // Citizen Profile State
  const [citizenProfile, setCitizenProfile] = useState<CitizenProfile>({
    age: 32,
    gender: 'Male',
    medicalHistory: {
      asthma: false,
      copd: false,
      heartDisease: false,
      pregnancy: false,
    },
    occupation: 'Software Engineer',
    location: 'Dwarka',
    language: 'English'
  });

  const updateCitizenProfile = (profile: Partial<CitizenProfile>) => {
    setCitizenProfile((prev) => ({ ...prev, ...profile }));
  };

  const [citizenHealthReport, setCitizenHealthReport] = useState({
    healthRisk: 'Moderate' as 'Low' | 'Moderate' | 'High' | 'Severe' | 'Hazardous',
    exposureIndex: 120,
    outdoorAdvisory: 'Safe to go outside.',
    indoorAdvisory: 'No action required.',
    maskRecommendation: 'No mask required.',
    exerciseAdvisory: 'Standard exercise.',
    schoolAdvisory: 'Normal hours.'
  });

  // Calculate health risk based on profile and simulated AQI
  useEffect(() => {
    let exposureMultiplier = 1.0;
    if (citizenProfile.medicalHistory.asthma) exposureMultiplier += 0.35;
    if (citizenProfile.medicalHistory.copd) exposureMultiplier += 0.45;
    if (citizenProfile.medicalHistory.heartDisease) exposureMultiplier += 0.30;
    if (citizenProfile.medicalHistory.pregnancy) exposureMultiplier += 0.25;
    if (citizenProfile.age > 60) exposureMultiplier += 0.20;
    if (citizenProfile.age < 8) exposureMultiplier += 0.15;
    if (citizenProfile.occupation.toLowerCase().includes('traffic') || citizenProfile.occupation.toLowerCase().includes('outdoor') || citizenProfile.occupation.toLowerCase().includes('construction')) {
      exposureMultiplier += 0.40;
    }

    const calculatedExposure = Math.round(simulatedAqi * exposureMultiplier);

    let risk: 'Low' | 'Moderate' | 'High' | 'Severe' | 'Hazardous' = 'Moderate';
    let outdoor = 'Safe for outdoor recreation.';
    let indoor = 'Safe indoors. Keep windows open for ventilation.';
    let mask = 'No mask required.';
    let exercise = 'Ideal conditions for outdoor training.';
    let school = 'Normal operations. Outdoor games permitted.';

    if (calculatedExposure <= 50) {
      risk = 'Low';
    } else if (calculatedExposure <= 100) {
      risk = 'Moderate';
      if (exposureMultiplier > 1.2) {
        outdoor = 'Sensitive individuals should limit prolonged outdoor exertion.';
        mask = 'Surgical mask recommended for sensitive groups.';
      }
    } else if (calculatedExposure <= 200) {
      risk = 'High';
      outdoor = 'Limit prolonged or heavy outdoor exertion. Take frequent breaks.';
      indoor = 'Close windows to prevent outdoor infiltration. Air purifiers recommended.';
      mask = 'N95 respirator recommended for outdoor commutes.';
      exercise = 'Move workouts indoors or reduce intensity.';
      school = 'Limit outdoor sports. Suspend primary school activities.';
    } else if (calculatedExposure <= 300) {
      risk = 'Severe';
      outdoor = 'Avoid outdoor activities. Keep outdoor duration extremely brief.';
      indoor = 'Close all windows. Operate air purifiers on high. Use air recirculation.';
      mask = 'N95/N99 respirator mandatory for all outdoor activities.';
      exercise = 'Avoid all outdoor physical activities. Exercise indoors.';
      school = 'Suspend all outdoor activity. Virtual classrooms recommended.';
    } else {
      risk = 'Hazardous';
      outdoor = 'Critical Alert: Stay indoors. Complete health warning active.';
      indoor = 'Total isolation from outside air. Run HEPA filtration units continuously.';
      mask = 'Full respiratory protection required. Do not go outside.';
      exercise = 'Absolute rest. Restrict physical strain.';
      school = 'Emergency closure of all physical schools.';
    }

    setCitizenHealthReport({
      healthRisk: risk,
      exposureIndex: calculatedExposure,
      outdoorAdvisory: outdoor,
      indoorAdvisory: indoor,
      maskRecommendation: mask,
      exerciseAdvisory: exercise,
      schoolAdvisory: school
    });
  }, [citizenProfile, simulatedAqi]);

  // Government enforcement tasks
  const [inspections, setInspections] = useState<InspectionTask[]>([]);
  const [optimizedRoute, setOptimizedRoute] = useState<[number, number][]>([]);

  useEffect(() => {
    const base = CITIES[currentCityName] || CITIES.Delhi;
    const tasks: InspectionTask[] = [];

    base.constructionSites.forEach((site) => {
      let priorityScore = site.pm10Contribution * 1.5;
      if (site.permitStatus === 'Expired') priorityScore += 25;
      if (!site.mitigationSprinklers) priorityScore += 20;
      priorityScore = Math.min(99, Math.round(priorityScore));

      let reason = `High PM10 emissions detected (${site.pm10Contribution} ug/m3).`;
      if (site.permitStatus === 'Expired') reason += ' Operating with an EXPIRED emission permit.';
      if (!site.mitigationSprinklers) reason += ' Standard dust suppression sprinklers inactive.';

      tasks.push({
        id: site.id,
        name: site.name,
        type: 'Construction',
        lat: site.lat,
        lng: site.lng,
        priorityScore,
        reason,
        permitStatus: site.permitStatus,
        evidence: {
          photoUrl: '/assets/images/construction_dust.jpg', // Placeholder mapped locally
          satelliteLog: `Sentinel-5P Albedo Index exceeded at coords: ${site.lat}, ${site.lng}`,
          historicalViolations: site.violationsCount
        }
      });
    });

    base.industrialZones.forEach((ind) => {
      let priorityScore = ind.so2Contribution * 1.3;
      if (ind.status === 'Operational') priorityScore += 10;
      priorityScore = Math.min(99, Math.round(priorityScore));

      tasks.push({
        id: ind.id,
        name: ind.name,
        type: 'Industrial',
        lat: ind.lat,
        lng: ind.lng,
        priorityScore,
        reason: `SO2 plume detected (${ind.so2Contribution} ppb). Potential stack leakage.`,
        permitStatus: 'Active',
        evidence: {
          photoUrl: '/assets/images/factory_smoke.jpg',
          satelliteLog: `Sentinel-5P NO2/SO2 column density alert. Coords: ${ind.lat}, ${ind.lng}`,
          historicalViolations: 2
        }
      });
    });

    base.hotspots.forEach((spot) => {
      tasks.push({
        id: spot.id,
        name: spot.name,
        type: 'Hotspot',
        lat: spot.lat,
        lng: spot.lng,
        priorityScore: spot.confidence,
        reason: `NASA FIRMS Thermal Hotspot detected (${spot.confidence}% fire confidence).`,
        permitStatus: 'N/A',
        evidence: {
          photoUrl: '/assets/images/stubble_burning.jpg',
          satelliteLog: `MODIS Thermal anomaly detected at ${spot.lat}, ${spot.lng}`,
          historicalViolations: 1
        }
      });
    });

    // Sort by priority score descending
    tasks.sort((a, b) => b.priorityScore - a.priorityScore);
    setInspections(tasks);

    // Build optimized inspection path (simple TSP order by sorting coordinates)
    if (tasks.length > 0) {
      const routeCoords: [number, number][] = [base.center];
      const remaining = [...tasks];
      let current = base.center;

      while (remaining.length > 0) {
        // Find nearest next node
        let nearestIdx = 0;
        let minDist = Infinity;
        for (let i = 0; i < remaining.length; i++) {
          const d = Math.hypot(remaining[i].lat - current[0], remaining[i].lng - current[1]);
          if (d < minDist) {
            minDist = d;
            nearestIdx = i;
          }
        }
        const nextNode = remaining.splice(nearestIdx, 1)[0];
        routeCoords.push([nextNode.lat, nextNode.lng]);
        current = [nextNode.lat, nextNode.lng];
      }
      routeCoords.push(base.center); // Return to base
      setOptimizedRoute(routeCoords);
    }
  }, [currentCityName]);

  const triggerInspectionAction = (id: string, action: 'pause' | 'close' | 'warn') => {
    // Modify simulated metrics based on enforcing action
    if (action === 'pause' || action === 'close') {
      setSimulatedAqi((prev) => Math.max(35, prev - 12));
    }
    setInspections((prev) => prev.filter((t) => t.id !== id));
  };

  // Copilot conversational assistant state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Hello, Command Specialist. I am the GeoSense AI Copilot. I have analyzed current environmental telemetry and urban activities in ${currentCityName}. How can I assist you in reducing pollution today?`,
      timestamp: new Date()
    }
  ]);

  const sendCopilotMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text,
      timestamp: new Date()
    };
    setChatMessages((prev) => [...prev, userMsg]);

    // Simulate agent processing and responding with high quality explainable AI
    setTimeout(() => {
      let reply = '';
      const prompt = text.toLowerCase();

      if (prompt.includes('why') && (prompt.includes('aqi') || prompt.includes('increasing') || prompt.includes('high'))) {
        reply = `According to our Multi-Agent Source Attribution:
- **Construction Dust is driving 42%** of emissions, caused by active excavation at metro and housing sites.
- **Traffic is responsible for 28%**, spiked by diesel freight trucks on highway junctions.
- **Stubble/Biomass burning** detected via Sentinel-5P accounts for 9% of PM2.5 concentrations.
- **Meteorology**: A low wind speed of ${baseCityData.weather.windSpeed} km/h and high relative humidity (${baseCityData.weather.humidity}%) are trapping particles in the boundary layer.`;
      } else if (prompt.includes('intervention') || prompt.includes('suggest') || prompt.includes('recommend')) {
        reply = `Based on the active pollution profile, I recommend the following administrative actions:
1. **Pause construction** at high-spiking sites (e.g. ${inspections[0]?.name || 'Metro Phase IV Site 12'}). (Impact: -15 AQI points).
2. **Deploy heavy road sweepers & water sprinklers** along high traffic corridors (Impact: -8 AQI points).
3. **Impose truck traffic diversions** on main highway networks (Impact: -11 AQI points).
Total estimated mitigation impact: **-34 AQI points**.`;
      } else if (prompt.includes('ban') && prompt.includes('truck')) {
        reply = `Simulating policy lever: **[Ban Diesel Trucks]**
- **AQI impact**: Projected to drop by approximately 32 points.
- **Health benefits**: PM2.5 levels will fall by 15%, resulting in a estimated 8% drop in respiratory-related emergency admissions.
- **Economic implications**: Transport delays will rise by 14%, costing an estimated 1.8M INR daily.
- **Citizen satisfaction**: Expected to rise by 12% due to visible traffic control and cleaner air.`;
      } else if (prompt.includes('briefing') || prompt.includes('summary')) {
        reply = `### Daily Environmental Briefing for ${currentCityName}
- **Current AQI**: ${simulatedAqi} (${simulatedAqi > 300 ? 'Hazardous' : simulatedAqi > 200 ? 'Poor' : 'Moderate'})
- **Dominant source**: Construction dust (${simulatedAttribution.construction}%)
- **Top inspection target**: ${inspections[0]?.name || 'Metro Phase IV Site 12'} (Priority score: ${inspections[0]?.priorityScore || 94}%)
- **Recommended Policy**: Enacting construction limits and increasing public electric transit frequencies.`;
      } else if (prompt.includes('ward') && prompt.includes('polluted')) {
        const sortedWards = [...baseCityData.wards].sort((a, b) => b.aqi - a.aqi);
        reply = `The most polluted ward in ${currentCityName} is currently **${sortedWards[0].name}** with an AQI of **${sortedWards[0].aqi}**, closely followed by **${sortedWards[1].name}** (AQI: ${sortedWards[1].aqi}). Active industrial emissions and local congestion are the primary drivers.`;
      } else {
        reply = `Understood. I am running a scenario analysis on ${currentCityName} with current wind flow (${baseCityData.weather.windDir}° at ${baseCityData.weather.windSpeed} km/h). Let me know if you would like me to simulate policy adjustments, compile an enforcement report, or run a citizen health assessment.`;
      }

      const agentMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'assistant',
        text: reply,
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, agentMsg]);
    }, 1000);
  };

  const clearChat = () => {
    setChatMessages([
      {
        id: 'welcome',
        sender: 'assistant',
        text: `Hello, Command Specialist. I am the GeoSense AI Copilot. How can I help you reduce pollution?`,
        timestamp: new Date()
      }
    ]);
  };

  return (
    <SimulationContext.Provider
      value={{
        currentCityName,
        currentCity: baseCityData,
        setCurrentCityName,
        viewLevel,
        setViewLevel,
        userRole,
        setUserRole,
        layers,
        toggleLayer,
        policies,
        togglePolicy,
        resetPolicies,
        simulatedAqi,
        simulatedPollutants,
        simulatedAttribution,
        timelineStep,
        setTimelineStep,
        citizenProfile,
        updateCitizenProfile,
        citizenHealthReport,
        inspections,
        optimizedRoute,
        triggerInspectionAction,
        chatMessages,
        sendCopilotMessage,
        clearChat
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
};

export const useSimulation = () => {
  const context = useContext(SimulationContext);
  if (context === undefined) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
};
