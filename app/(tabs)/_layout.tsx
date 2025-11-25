import AntDesign from "@expo/vector-icons/AntDesign";
import { Tabs } from "expo-router";
import { Text, View } from "react-native";

import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import * as Haptics from 'expo-haptics';


export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="sessions"
        listeners={{
          tabPress:()=>{
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          },
        }}
        options={{
          tabBarLabel: ({ color }) => (
            <Text style={{ color: color, fontSize: 12, marginBottom: 3 }}>
              Sessions
            </Text>
          ),
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="ondemand-video" size={size} color={color} />
          ),
        
        }}
        
      />
      <Tabs.Screen
        name="ai"
        listeners={{
          tabPress:()=>{
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          },
        }}
        options={{
          tabBarLabel: ({ color }) => (
            <Text style={{ color: color, fontSize: 12, marginBottom: 3 }}>
              AI
            </Text>
          ),
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="brain" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="home"
        listeners={{
          tabPress:()=>{
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          },
        }}
        options={{
          tabBarLabel: () => null,
          tabBarIcon: () => (
            <View className="items-center justify-center">
              <View className="h-16 w-16 bg-blue-600 rounded-full items-center justify-center">
                <AntDesign name="home" size={28} color="white" />
              </View>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="medCalc"
        listeners={{
          tabPress:()=>{
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          },
        }}
        options={{
          tabBarLabel: ({ color }) => (
            <Text style={{ color: color, fontSize: 12, marginBottom: 3 }}>
              Med Calc
            </Text>
          ),
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="calculator" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="library"
        listeners={{
          tabPress:()=>{
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          },
        }}
        options={{
          tabBarLabel: ({ color }) => (
            <Text style={{ color: color, fontSize: 12, marginBottom: 3 }}>
              Library
            </Text>
          ),
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="library-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
