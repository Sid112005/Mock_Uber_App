import React, { useEffect, useRef } from "react";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import tw from "twrnc";
import { useDispatch, useSelector } from "react-redux";
import {
  selectDestination,
  selectOrigin,
  setTravelTimeInformation,
} from "@/store/uberSlices";
import MapViewDirections from "react-native-maps-directions";
import { GOOGLE_API_KEY } from "@/config";

const MapContent = () => {
  const origin = useSelector(selectOrigin);
  const destination = useSelector(selectDestination);
  const mapRef = useRef<MapView>(null);
  const dispatch = useDispatch();

  useEffect(() => {
    // Zoom out to show Pickup, Destination, AND the simulated Driver pin
    if (!origin?.location || !destination?.location || !mapRef.current) return;

    mapRef.current.fitToSuppliedMarkers(["origin", "destination", "driver"], {
      edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
      animated: true,
    });
  }, [origin, destination]);

  useEffect(() => {
    if (!origin?.location || !destination?.location) return;
    
    const getTravelTime = async () => {
      const originCoord = `${origin.location.lat},${origin.location.lng}`;
      const destCoord = `${destination.location.lat},${destination.location.lng}`;

      try {
        const response = await fetch(
          `https://maps.googleapis.com/maps/api/distancematrix/json?units=metric&origins=${originCoord}&destinations=${destCoord}&key=${GOOGLE_API_KEY}`
        );
        const data = await response?.json();
        
        if (data?.rows[0]?.elements[0]?.status === "OK") {
           dispatch(setTravelTimeInformation(data.rows[0].elements[0]));
        } else {
           console.log("Distance Matrix Error:", data?.rows[0]?.elements[0]?.status);
        }
      } catch (error) {
        console.log("Error fetching travel time data", error);
      }
    };
    getTravelTime();
  }, [origin, destination, dispatch]);

  return (
    <MapView
      ref={mapRef}
      style={tw`flex-1`}
      provider={PROVIDER_GOOGLE}
      mapType="standard" 
      scrollEnabled={true}
      zoomEnabled={true}
      pitchEnabled={true}
      rotateEnabled={true}
      accessibilityLabel="Thane Navigation Map"
      initialRegion={{
        latitude: origin?.location?.lat || 19.2183,
        longitude: origin?.location?.lng || 72.9781,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      }}
    >
      {origin?.location && destination?.location && (
        <MapViewDirections
          origin={{
            latitude: origin.location.lat,
            longitude: origin.location.lng,
          }}
          destination={{
            latitude: destination.location.lat,
            longitude: destination.location.lng,
          }}
          apikey={GOOGLE_API_KEY}
          strokeWidth={4}
          strokeColor="black"
        />
      )}

      {/* DRIVER SIMULATION: Using a Blue Pin to avoid "Unable to resolve module" crash */}
      {origin?.location && destination?.location && (
        <Marker
          coordinate={{
            latitude: origin.location.lat + 0.0015,
            longitude: origin.location.lng + 0.0015,
          }}
          title="Your Driver"
          description="Arriving in 3 mins"
          pinColor="blue" 
          identifier="driver"
          accessibilityLabel="Driver is 200 meters away at the next turning"
        />
      )}

      {origin?.location && (
        <Marker
          coordinate={{
            latitude: origin.location.lat,
            longitude: origin.location.lng,
          }}
          title="Pickup Location"
          description={origin.description}
          identifier="origin"
          accessibilityLabel={`Pickup point at ${origin.description}`}
        />
      )}

      {destination?.location && (
        <Marker
          coordinate={{
            latitude: destination.location.lat,
            longitude: destination.location.lng,
          }}
          title="Dropoff Location"
          description={destination.description}
          identifier="destination"
          accessibilityLabel={`Dropoff point at ${destination.description}`}
        />
      )}
    </MapView>
  );
};

export default MapContent;