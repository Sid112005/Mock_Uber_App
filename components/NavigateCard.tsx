import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import React, { useState } from "react";
import Container from "./Container";
import Title from "./Title";
import tw from "twrnc";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import { GOOGLE_API_KEY } from "@/config";
import { useDispatch } from "react-redux";
import { setDestination } from "@/store/uberSlices";
import NavFavorite from "./NavFavorite";
import { TabBarIcon } from "./navigation/TabBarIcon";
import RiderCard from "./RiderCard";

const NavigateCard = () => {
  const [viewState, setViewState] = useState<"search" | "select" | "confirmed">("search");
  const dispatch = useDispatch();

  return (
    <Container className="flex-1 bg-white">
      {/* STATE 3: RIDE CONFIRMED (Success Hook for AI) */}
      {viewState === "confirmed" ? (
        <View style={tw`p-5 flex-1 items-center justify-center`}>
          <View style={tw`bg-green-100 p-4 rounded-full mb-4`}>
             <TabBarIcon name="checkmark-circle" color="green" size={50} />
          </View>
          
          {/* CRITICAL: This text triggers the checkForConfirmation() in Kotlin */}
          <Text 
            accessible={true}
            accessibilityLabel="Ride on the way!"
            style={tw`text-2xl font-bold text-center`}
          >
            Ride on the way!
          </Text>
          
          <Text style={tw`text-gray-500 text-center mt-2 text-lg`}>
            Your driver will arrive in 3 minutes.
          </Text>
          
          <View style={tw`mt-6 w-full px-10`}>
            <TouchableOpacity 
              onPress={() => setViewState("search")}
              style={tw`bg-black py-4 rounded-full shadow-md`}
              accessibilityLabel="Contact Driver"
            >
              <Text style={tw`text-white text-center font-bold`}>Contact Driver</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={() => setViewState("search")}
              style={tw`mt-4 py-2`}
              accessibilityLabel="Cancel Ride"
            >
              <Text style={tw`text-red-500 text-center font-medium`}>Cancel Ride</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : 
      
      // STATE 2: SELECT A RIDE (The 2-Way Price Reading Happens Here)
      viewState === "select" ? (
        <RiderCard setViewState={setViewState} />
      ) : (
        
        // STATE 1: SEARCHING (Ghost Typing Target)
        <>
          <Title className="text-xl text-center py-5">Good evening, Siddhi</Title>
          
          <View style={tw`border-t border-gray-100 flex-shrink`}>
            <View>
              <GooglePlacesAutocomplete
                styles={inputBoxStyles}
                placeholder="Where to, Thane?" 
                nearbyPlacesAPI="GooglePlacesSearch"
                debounce={400}
                query={{
                  key: GOOGLE_API_KEY,
                  language: "en",
                  components: "country:in",
                }}
                fetchDetails={true}
                minLength={2}
                enablePoweredByContainer={false}
                onPress={(data, details = null) => {
                  if (details?.geometry?.location) {
                    dispatch(
                      setDestination({
                        location: details.geometry.location,
                        description: data.description,
                      })
                    );
                    setViewState("select"); 
                  }
                }}
                textInputProps={{
                  accessible: true,
                  /* MATCHES KOTLIN SEARCH LOGIC */
                  accessibilityLabel: "DestinationSearchBox", 
                  placeholderTextColor: "gray",
                  returnKeyType: "search",
                }}
              />
            </View>

            <NavFavorite setViewState={setViewState} />

            <View style={tw`flex-row bg-white justify-evenly py-2 mt-auto border-t border-t-gray-200`}>
              <TouchableOpacity
                onPress={() => setViewState("select")}
                style={tw`flex-row items-center justify-between bg-black w-24 px-4 py-3 rounded-full`}
                accessibilityLabel="Book a ride"
              >
                <TabBarIcon name="car" color={"white"} size={20} />
                <Text style={tw`text-white ml-2`}>Rides</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={tw`flex flex-row items-center justify-between w-24 px-4 py-3 rounded-full border border-gray-300`}
                accessibilityLabel="Order food"
              >
                <TabBarIcon name="fast-food-outline" color="black" size={20} />
                <Text style={tw`text-center ml-2`}>Eats</Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </Container>
  );
};

const inputBoxStyles = StyleSheet.create({
  container: { backgroundColor: "white", paddingTop: 20, flex: 0 },
  textInput: { fontSize: 18, backgroundColor: "#F3F4F6", borderRadius: 8 },
  textInputContainer: { paddingHorizontal: 20, paddingBottom: 0 },
});

export default NavigateCard;