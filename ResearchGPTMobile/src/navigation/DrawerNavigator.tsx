import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";

import api from "../services/api";

import DashboardScreen from "../screens/DashboardScreen";
import UploadScreen from "../screens/UploadScreen";
import PapersScreen from "../screens/PapersScreen";
import AIChatScreen from "../screens/AIChatScreen";
import InsightsScreen from "../screens/InsightsScreen";
import ReportScreen from "../screens/ReportsScreen";
import ProfileScreen from "../screens/ProfileScreen";

import CustomDrawer from "../components/CustomDrawer";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {

    const [profile, setProfile] = useState({
        name: "",
        email: "",
    });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {

        try {

            const token = await AsyncStorage.getItem("token");

            const res = await api.get("/me", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            console.log("DRAWER PROFILE:", res.data);

            setProfile({
                name: res.data.name || "",
                email: res.data.email || "",
            });

        } catch (error) {

            console.log("Drawer Profile Error:", error);

        }

    };

    return (

        <Drawer.Navigator

            drawerContent={(props) => (
                <CustomDrawer
                    {...props}
                    profile={profile}
                />
            )}

            screenOptions={{

                headerShown: false,

                drawerType: "slide",

                drawerStyle: {
                    backgroundColor: "#0A0A0D",
                    width: 290,
                },

                sceneStyle: {
                    backgroundColor: "#0A0A0D",
                },

                drawerActiveTintColor: "#D4AF37",

                drawerInactiveTintColor: "#A1A1AA",

                drawerActiveBackgroundColor:
                    "rgba(212,175,55,0.12)",

                drawerLabelStyle: {
                    fontSize: 15,
                    fontWeight: "600",
                    marginLeft: -10,
                },

                drawerItemStyle: {
                    borderRadius: 14,
                    marginHorizontal: 10,
                    marginVertical: 4,
                    paddingVertical: 4,
                },

            }}

        >

            <Drawer.Screen
                name="Home"
                component={DashboardScreen}
                options={{
                    drawerIcon: ({ color, size }) => (
                        <Ionicons
                            name="home-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

            <Drawer.Screen
                name="Upload Paper"
                component={UploadScreen}
                options={{
                    drawerIcon: ({ color, size }) => (
                        <Ionicons
                            name="cloud-upload-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

            <Drawer.Screen
                name="Research Library"
                component={PapersScreen}
                options={{
                    drawerIcon: ({ color, size }) => (
                        <Ionicons
                            name="library-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

            <Drawer.Screen
                name="AI Chat"
                component={AIChatScreen}
                options={{
                    drawerIcon: ({ color, size }) => (
                        <Ionicons
                            name="sparkles-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

            <Drawer.Screen
                name="Insights"
                component={InsightsScreen}
                options={{
                    drawerIcon: ({ color, size }) => (
                        <Ionicons
                            name="analytics-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

            <Drawer.Screen
                name="Reports"
                component={ReportScreen}
                options={{
                    drawerIcon: ({ color, size }) => (
                        <Ionicons
                            name="document-text-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

            <Drawer.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    drawerIcon: ({ color, size }) => (
                        <Ionicons
                            name="person-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

        </Drawer.Navigator>

    );

}