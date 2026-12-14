import React from "react";

import {
    View,
    StyleSheet,
    ViewStyle,
} from "react-native";

import { BlurView } from "expo-blur";

import Colors from "../theme/colors";
import Radius from "../theme/radius";
import Shadows from "../theme/shadows";

type Props = {

    children: React.ReactNode;

    style?: ViewStyle | ViewStyle[];

    intensity?: number;

};

export default function GlassCard({

    children,

    style,

    intensity = 35,

}: Props) {

    return (

        <View
            style={[
                styles.shadow,
                style,
            ]}
        >

            <BlurView

                intensity={intensity}

                tint="dark"

                style={styles.card}

            >

                {children}

            </BlurView>

        </View>

    );

}

const styles = StyleSheet.create({

    shadow: {

        ...Shadows.glass,

    },

    card: {

        backgroundColor: Colors.glass,

        borderWidth: 1,

        borderColor: Colors.glassBorder,

        borderRadius: Radius.lg,

        overflow: "hidden",

        padding: 22,

    },

});