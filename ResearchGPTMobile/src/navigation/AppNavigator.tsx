import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import PapersScreen from "../screens/PapersScreen";
import RegisterScreen from "../screens/RegisterScreen";
import UploadScreen from "../screens/UploadScreen";
import DashboardScreen from "../screens/DashboardScreen";
import PDFViewerScreen from "../screens/PDFViewerScreen";
import AIChatScreen from "../screens/AIChatScreen";
import InsightsScreen from "../screens/InsightsScreen";
import ReportScreen from "../screens/ReportsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import DrawerNavigator from "./DrawerNavigator";
const Stack = createNativeStackNavigator();

export default function AppNavigator() {

    return (

        <NavigationContainer>

            <Stack.Navigator

                screenOptions={{

                    headerShown: false,

                }}

            >

                <Stack.Screen

                    name="Login"

                    component={LoginScreen}

                />

                <Stack.Screen

                    name="Register"

                    component={RegisterScreen}

                />

                <Stack.Screen

                    name="Dashboard"

                    component={DrawerNavigator}
                    options={{ headerShown: false }}

                />
                <Stack.Screen
                    name="Upload"
                    component={UploadScreen}
                />
                <Stack.Screen
                    name="Papers"
                    component={PapersScreen}
                />
                <Stack.Screen
                    name="PDFViewer"
                    component={PDFViewerScreen}
                />
                <Stack.Screen

                    name="AIChat"

                    component={AIChatScreen}

                />
                <Stack.Screen

                    name="Insights"

                    component={InsightsScreen}

                />
                <Stack.Screen
                    name="Report"
                    component={ReportScreen}
                />
                <Stack.Screen
                    name="Profile"
                    component={ProfileScreen}
                />



            </Stack.Navigator>

        </NavigationContainer>

    );

}