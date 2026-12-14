import React from "react";
import {
    View,
    TextInput,
    StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SearchBar() {
    return (
        <View style={styles.container}>
            <Ionicons
                name="search-outline"
                size={20}
                color="#71717A"
            />

            <TextInput
                placeholder="Search papers, reports, AI chats..."
                placeholderTextColor="#71717A"
                style={styles.input}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 54,
        backgroundColor: "#18181B",
        borderRadius: 18,
        paddingHorizontal: 18,
        flexDirection: "row",
        alignItems: "center",
        marginTop: 18,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.06)",
    },

    input: {
        flex: 1,
        marginLeft: 10,
        color: "#FFFFFF",
        fontSize: 16,
    },
});