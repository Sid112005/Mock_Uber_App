import { View, Alert } from "react-native";
import React, { useEffect } from "react";
import Container from "@/components/Container";
import tw from "twrnc";
import MapContent from "@/components/MapContent";
import NavigateCard from "@/components/NavigateCard";
import * as Location from "expo-location";
import { useDispatch, useSelector } from "react-redux";
import { setOrigin, selectOrigin } from "@/store/uberSlices"; // Ensure selectOrigin is imported

const MapScreen = () => {
  const dispatch = useDispatch();
  const origin = useSelector(selectOrigin); // Track if origin already exists

  useEffect(() => {
    const getMyLocation = async () => {
      // Don't re-fetch if we already have a location (prevents map jumping)
      if (origin) return;

      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        dispatch(setOrigin({
          location: { lat: 19.1857, lng: 72.9751 },
          description: "Thane East (Fallback)",
        }));
        return;
      }

      // High accuracy is key for a navigation app
      try {
        let location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });
        
        dispatch(setOrigin({
          location: {
            lat: location.coords.latitude,
            lng: location.coords.longitude,
          },
          description: "My Real-time Location",
        }));
      } catch (error) {
        console.error("Location Fetch Error:", error);
        // Secondary fallback if high accuracy fails
        dispatch(setOrigin({
          location: { lat: 19.1857, lng: 72.9751 },
          description: "Thane East (Station Area)",
        }));
      }
    };

    getMyLocation();
  }, [dispatch, origin]); // Add origin to dependency array

  return (
    <Container className="p-0">
      <View style={tw`h-1/2`}>
        <MapContent />
      </View>
      <View style={tw`h-1/2`}>
        <NavigateCard />
      </View>
    </Container>
  );
};

export default MapScreen;