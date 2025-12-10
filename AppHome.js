import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function AppHome() {
  return (
    <View className="flex-1 bg-white justify-center items-center p-6">
      <Text className="text-3xl font-bold mb-6">My Mobile App</Text>

      <TouchableOpacity className="bg-blue-500 rounded-2xl p-4 w-48 mb-4">
        <Text className="text-center text-white text-lg">Login</Text>
      </TouchableOpacity>

      <TouchableOpacity className="bg-gray-800 rounded-2xl p-4 w-48">
        <Text className="text-center text-white text-lg">Register</Text>
      </TouchableOpacity>
    </View>
  );
}
