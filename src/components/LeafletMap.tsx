import React, { useEffect, useRef } from 'react';
import { useSimulation } from '../context/SimulationContext';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export const LeafletMap: React.FC = () => {
  const { currentCity, layers, optimizedRoute, simulatedAqi } = useSimulation();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Create Leaflet Map instance
    const map = L.map(mapContainerRef.current, {
      center: currentCity.center,
      zoom: 12,
      zoomControl: false, // Disables standard controls to maintain dark theme layout
      attributionControl: false
    });

    // Add CartoDB Dark Matter base tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 20
    }).addTo(map);

    // Zoom buttons custom placement
    L.control.zoom({
      position: 'bottomleft'
    }).addTo(map);

    mapRef.current = map;
    
    // Group to manage dynamic layers
    const layerGroup = L.layerGroup().addTo(map);
    layerGroupRef.current = layerGroup;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update map coordinates on city change
  useEffect(() => {
    const map = mapRef.current;
    if (map) {
      map.setView(currentCity.center, 12, { animate: true });
    }
  }, [currentCity.center]);

  // Redraw layers when toggles or context changes
  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    // Clear previous vector graphics
    group.clearLayers();

    // 1. Draw Wards AQI Heatmap overlay
    if (layers.aqiHeatmap && currentCity.wards) {
      currentCity.wards.forEach((ward) => {
        // Find coordinates centered around ward relative to center
        // Mocking offset coordinates for wards
        const offsetLat = currentCity.center[0] + (Math.sin(ward.id.charCodeAt(3)) * 0.04);
        const offsetLng = currentCity.center[1] + (Math.cos(ward.id.charCodeAt(3)) * 0.05);
        
        let color = '#10b981'; // safe
        if (ward.aqi > 200) color = '#ef4444'; // poor
        else if (ward.aqi > 100) color = '#f59e0b'; // moderate

        L.circle([offsetLat, offsetLng], {
          radius: 2500,
          fillColor: color,
          fillOpacity: 0.15,
          stroke: false
        })
        .bindTooltip(`<div class="font-mono text-xs text-white"><b>${ward.name} Ward</b><br/>Simulated AQI: ${ward.aqi}</div>`, {
          direction: 'top',
          className: 'leaflet-tooltip-custom'
        })
        .addTo(group);
      });
    }

    // 2. Draw Construction Sites Markers
    if (layers.constructionSites && currentCity.constructionSites) {
      currentCity.constructionSites.forEach((site) => {
        const marker = L.circleMarker([site.lat, site.lng], {
          radius: 8,
          fillColor: '#f59e0b',
          fillOpacity: 0.8,
          color: '#ffffff',
          weight: 1.5
        });

        const tooltipContent = `
          <div class="font-mono text-xs p-1">
            <span class="font-bold block text-brand-amber">🏗️ ${site.name}</span>
            <span>PM10: ${site.pm10Contribution} ug/m3</span><br/>
            <span>Status: ${site.status}</span><br/>
            <span>Permit: ${site.permitStatus}</span>
          </div>
        `;

        marker.bindPopup(tooltipContent).addTo(group);
      });
    }

    // 3. Draw Industrial Zones
    if (layers.industrialZones && currentCity.industrialZones) {
      currentCity.industrialZones.forEach((ind) => {
        // Draw buffer radius representation
        L.circle([ind.lat, ind.lng], {
          radius: 1200,
          fillColor: '#8b5cf6',
          fillOpacity: 0.12,
          color: '#8b5cf6',
          weight: 1,
          dashArray: '4,4'
        }).addTo(group);

        const marker = L.circleMarker([ind.lat, ind.lng], {
          radius: 9,
          fillColor: '#8b5cf6',
          fillOpacity: 0.8,
          color: '#ffffff',
          weight: 1.5
        });

        const tooltipContent = `
          <div class="font-mono text-xs p-1">
            <span class="font-bold block text-brand-violet">🏭 ${ind.name}</span>
            <span>Type: ${ind.type}</span><br/>
            <span>SO2 Load: ${ind.so2Contribution} ppb</span><br/>
            <span>Status: ${ind.status}</span>
          </div>
        `;

        marker.bindPopup(tooltipContent).addTo(group);
      });
    }

    // 4. Draw Satellite Hotspots
    if (layers.satellites && currentCity.hotspots) {
      currentCity.hotspots.forEach((spot) => {
        // Red flashing circle
        L.circle([spot.lat, spot.lng], {
          radius: 800,
          fillColor: '#ef4444',
          fillOpacity: 0.25,
          color: '#ef4444',
          weight: 1,
          className: 'animate-pulse'
        }).addTo(group);

        const marker = L.circleMarker([spot.lat, spot.lng], {
          radius: 6,
          fillColor: '#ef4444',
          fillOpacity: 0.9,
          color: '#ffffff',
          weight: 1.5
        });

        const tooltipContent = `
          <div class="font-mono text-xs p-1">
            <span class="font-bold block text-brand-rose">🔥 NASA Sat Hotspot</span>
            <span>Type: ${spot.source}</span><br/>
            <span>Confidence: ${spot.confidence}%</span>
          </div>
        `;

        marker.bindPopup(tooltipContent).addTo(group);
      });
    }

    // 5. Draw Traffic segments polylines
    if (layers.trafficDensity && currentCity.trafficSegments) {
      currentCity.trafficSegments.forEach((seg) => {
        let color = '#22c55e'; // Low density green
        if (seg.density === 'High') color = '#ef4444'; // Red
        else if (seg.density === 'Medium') color = '#eab308'; // Yellow

        L.polyline(seg.coords, {
          color: color,
          weight: 4,
          opacity: 0.75
        })
        .bindTooltip(`<div class="font-mono text-[10px]">Avg Speed: ${seg.speedKmh} km/h</div>`)
        .addTo(group);
      });
    }

    // 6. Draw Hospital POIs
    if (layers.hospitals && currentCity.hospitals) {
      currentCity.hospitals.forEach((hos) => {
        L.circleMarker([hos.lat, hos.lng], {
          radius: 5,
          fillColor: '#06b6d4',
          fillOpacity: 0.9,
          color: '#ffffff',
          weight: 1
        })
        .bindTooltip(`<span class="font-mono text-[9px]">🏥 ${hos.name}</span>`)
        .addTo(group);
      });
    }

    // 7. Draw School POIs
    if (layers.schools && currentCity.schools) {
      currentCity.schools.forEach((sch) => {
        L.circleMarker([sch.lat, sch.lng], {
          radius: 5,
          fillColor: '#10b981',
          fillOpacity: 0.9,
          color: '#ffffff',
          weight: 1
        })
        .bindTooltip(`<span class="font-mono text-[9px]">🏫 ${sch.name}</span>`)
        .addTo(group);
      });
    }

    // 8. Draw Optimized Enforcement Route Path
    if (optimizedRoute && optimizedRoute.length > 0) {
      L.polyline(optimizedRoute, {
        color: '#3b82f6',
        weight: 3,
        dashArray: '6,6',
        opacity: 0.9
      })
      .bindTooltip('<div class="font-mono text-[9px] text-brand-blue">Inspector Dispatch Route</div>')
      .addTo(group);
    }

  }, [layers, currentCity, optimizedRoute]);

  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden border border-cyber-border bg-[#05070f]">
      {/* Map canvas container */}
      <div ref={mapContainerRef} className="w-full h-full min-h-[500px] z-10" />

      {/* Floating Map Legend Overlay */}
      <div className="absolute top-4 left-4 z-20 glass-panel p-4 font-mono text-[10px] space-y-2 pointer-events-auto shadow-glass-sm max-w-[200px]">
        <span className="font-bold text-slate-100 uppercase border-b border-cyber-border pb-1 block">Map Diagnostics</span>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#f59e0b] border border-white shrink-0"></span>
            <span>Construction Site</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#8b5cf6] border border-white shrink-0"></span>
            <span>Industrial Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ef4444] border border-white shrink-0"></span>
            <span>NASA Hotspot</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-4 bg-[#3b82f6] shrink-0"></span>
            <span>Inspection Path</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#10b981]/20 border border-[#10b981] shrink-0"></span>
            <span>Clean Ward Air</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ef4444]/20 border border-[#ef4444] shrink-0"></span>
            <span>High Risk Ward</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default LeafletMap;
