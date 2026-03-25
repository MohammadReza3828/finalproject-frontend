import { Tabs } from "expo-router";
import React from "react";

// defines the tab navigation layout for the app
export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}> {/* hide default header */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home", // label shown in tab
        }}
      />
    </Tabs>
  );
}