import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";

interface Props {
    profile: {
        name: string;
        email: string;
    };

    onProfile: () => void;
}

export default function Header({
    profile,
    onProfile,
}: Props) {

    const navigation = useNavigation<any>();

    const getGreeting = () => {
        const hour = new Date().getHours();

        if (hour < 12) return "Good Morning";
        if (hour < 17) return "Good Afternoon";
        return "Good Evening";
    };

    return (
        <View style={styles.container}>

            {/* Left Section */}

            <View style={styles.leftSection}>

                <TouchableOpacity
                    style={styles.menuButton}
                    onPress={() =>
                        navigation.dispatch(
                            DrawerActions.openDrawer()
                        )
                    }
                >
                    <Ionicons
                        name="menu"
                        size={28}
                        color="#D4AF37"
                    />
                </TouchableOpacity>

                <View>

                    <Text style={styles.greeting}>
                        {getGreeting()},
                    </Text>

                    <Text style={styles.name}>
                        {profile.name || "Researcher"}
                    </Text>

                    <Text style={styles.subtitle}>
                        AI Research Workspace
                    </Text>

                </View>

            </View>

            {/* Profile */}

            <TouchableOpacity
                style={styles.profileButton}
                onPress={onProfile}
            >
                <Ionicons
                    name="person"
                    size={22}
                    color="#D4AF37"
                />
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {

        marginTop: 60,

        marginBottom: 24,

        flexDirection: "row",

        justifyContent: "space-between",

        alignItems: "center",

    },

    leftSection: {

        flexDirection: "row",

        alignItems: "center",

        flex: 1,

    },

    menuButton: {

        width: 46,

        height: 46,

        borderRadius: 14,

        justifyContent: "center",

        alignItems: "center",

        marginRight: 16,

    },

    greeting: {

        color: "#A1A1AA",

        fontSize: 14,

    },

    name: {

        color: "#FFFFFF",

        fontSize: 28,

        fontWeight: "700",

        marginTop: 2,

    },

    subtitle: {

        color: "#D4AF37",

        fontSize: 14,

        marginTop: 6,

    },

    profileButton: {

        width: 48,

        height: 48,

        borderRadius: 24,

        backgroundColor: "#18181B",

        borderWidth: 1,

        borderColor: "rgba(255,255,255,0.08)",

        justifyContent: "center",

        alignItems: "center",

    },

});