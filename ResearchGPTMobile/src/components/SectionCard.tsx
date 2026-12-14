import React from "react";
import { View, StyleSheet } from "react-native";

export default function SectionCard({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <View style={styles.container}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#18181B",
        borderRadius: 22,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.05)",
        overflow: "hidden",
        marginBottom: 20,
    },
});