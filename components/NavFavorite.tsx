import { View, Text, FlatList, TouchableOpacity } from "react-native";
import React, { Dispatch, SetStateAction } from "react";
import tw from "twrnc";
import { useDispatch } from "react-redux";
import { setDestination } from "@/store/uberSlices";

// 1. DATA ARRAY: Re-added to fix "Cannot find name 'data'"
const data = [
  {
    _id: "301",
    icon: "home",
    location: "Home",
    destination: "Kapurbaudi, Thane West, Maharashtra",
    coords: { lat: 19.2183, lng: 72.9781 }
  },
  {
    _id: "302",
    icon: "briefcase",
    location: "Work",
    destination: "Viviana Mall, Thane West, Maharashtra",
    coords: { lat: 19.2090, lng: 72.9750 }
  },
];

// 2. INTERFACE: Updated to match the NavigateCard state
interface NavFavoriteProps {
  setViewState: Dispatch<SetStateAction<"search" | "select" | "confirmed">>;
}

const NavFavorite = ({ setViewState }: NavFavoriteProps) => {
  const dispatch = useDispatch();

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item?._id}
      ItemSeparatorComponent={() => (
        <View style={[tw`bg-gray-200`, { height: 1 }]} />
      )}
      renderItem={({ item }) => (
        <TouchableOpacity 
          style={tw`flex-row items-center p-5`}
          onPress={() => {
            // 3. UPDATE REDUX: Set coordinates for the map and pricing
            dispatch(setDestination({
              location: item.coords,
              description: item.destination
            }));

            // 4. TRIGGER UI: Move to the ride selection view
            setViewState("select");
          }}
          // THE BRIDGE: Critical labels for the AccessBridge AI agent
          accessibilityLabel={`Set destination to ${item.location}: ${item.destination}`}
          accessibilityRole="button"
        >
          <View>
            <Text style={tw`font-semibold text-lg`}>{item?.location}</Text>
            <Text style={tw`text-gray-500`}>{item?.destination}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
};

export default NavFavorite;