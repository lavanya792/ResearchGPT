import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import Colors from "../../theme/colors";

interface Props {
    onMenuPress: () => void;
}

export default function AIHeader({
    onMenuPress,
}: Props) {

    return (

        <View style={styles.container}>

            <TouchableOpacity
                onPress={onMenuPress}
            >
                <Ionicons
                    name="menu"
                    size={28}
                    color={Colors.primary}
                />
            </TouchableOpacity>

            <View style={styles.center}>

                <Text style={styles.title}>
                    AI Research Assistant
                </Text>

                <Text style={styles.subtitle}>
                    Chat with your research paper
                </Text>

            </View>

            <Ionicons
                name="sparkles"
                size={22}
                color={Colors.primary}
            />

        </View>

    );

}

const styles = StyleSheet.create({

    container: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 18,
        borderBottomWidth: 1,
        borderBottomColor: Colors.glassBorder,
    },

    center: {
        flex: 1,
        marginLeft: 18,
    },

    title: {
        color: Colors.text,
        fontSize: 22,
        fontWeight: "700",
    },

    subtitle: {
        color: Colors.textSecondary,
        marginTop: 4,
        fontSize: 13,
    },

});