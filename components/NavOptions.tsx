import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import React from "react";
import { navData } from "@/constants";
import tw from "twrnc";
import { useRouter } from "expo-router"; 
import { TabBarIcon } from "./navigation/TabBarIcon";
import { useSelector } from "react-redux";
import { selectOrigin } from "@/store/uberSlices";

const NavOptions = () => {
  const origin = useSelector(selectOrigin);
  const router = useRouter();

  return (
    <FlatList
      data={navData}
      horizontal
      keyExtractor={(item) => item?._id}
      renderItem={({ item }) => (
        <TouchableOpacity
          // FIX: Using relative path to find map.tsx in the root /app folder
          onPress={() => router.push("/map")} 
          disabled={!origin}
          // THE AGENT EYES: This label allows the Ghost Hand (Kotlin) to find the card.
          accessible={true}
          accessibilityLabel={item?.title} 
          accessibilityRole="button"
          accessibilityState={{ disabled: !origin }}
          style={tw`mt-3 pl-6 p-4 bg-gray-200 mr-4 rounded-lg border border-gray-300 ${
            !origin ? "opacity-20" : "opacity-100"
          }`}
        >
          <View>
            <Image
              source={item?.image}
              style={{ width: 120, height: 120, resizeMode: "contain" }}
            />
            <Text style={tw`py-2 text-lg font-semibold`}>{item?.title}</Text>
            
            <View
              style={tw`p-2 bg-black rounded-full w-10 h-10 items-center justify-center`}
            >
              <TabBarIcon name="arrow-forward" size={18} color="#ffffff" />
            </View>
          </View>
        </TouchableOpacity>
      )}
    />
  );
};

export default NavOptions;