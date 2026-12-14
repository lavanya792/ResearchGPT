import React from "react";

import {
    View,
    Text,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Image,
} from "react-native";

import ScreenBackground from "./ScreenBackground";
import GlassCard from "./GlassCard";

import Colors from "../theme/colors";
import Typography from "../theme/typography";
import Radius from "../theme/radius";

type Props = {

    title: string;

    subtitle: string;

    children: React.ReactNode;

};

export default function AuthLayout({

    title,

    subtitle,

    children,

}: Props) {

    return (

        <ScreenBackground>

            <KeyboardAvoidingView

                style={styles.flex}

                behavior={
                    Platform.OS === "ios"
                        ? "padding"
                        : undefined
                }

            >

                <ScrollView

                    contentContainerStyle={
                        styles.container
                    }

                    keyboardShouldPersistTaps="handled"

                    showsVerticalScrollIndicator={false}

                >

                    {/* =========================
                        RESEARCHGPT LOGO
                    ========================= */}

                    <View style={styles.logoContainer}>

                        <Image

                            source={require("../../assets/researchgpt-logo.png")}

                            style={styles.logo}

                        />

                    </View>


                    {/* =========================
                        TITLE
                    ========================= */}

                    <Text style={styles.title}>

                        {title}

                    </Text>


                    {/* =========================
                        SUBTITLE
                    ========================= */}

                    <Text style={styles.subtitle}>

                        {subtitle}

                    </Text>


                    {/* =========================
                        AUTH CARD
                    ========================= */}

                    <GlassCard style={styles.card}>

                        {children}

                    </GlassCard>


                    {/* =========================
                        FOOTER
                    ========================= */}

                    <Text style={styles.footer}>

                        ResearchGPT • AI Research Workspace

                    </Text>

                </ScrollView>

            </KeyboardAvoidingView>

        </ScreenBackground>

    );

}

const styles = StyleSheet.create({

    flex: {

        flex: 1,

    },


    container: {

        flexGrow: 1,

        justifyContent: "center",

        paddingHorizontal: 24,

        paddingVertical: 40,

    },


    /* =========================
       LOGO
    ========================= */

    logoContainer: {

        width: 150,

        height: 100,

        alignSelf: "center",

        justifyContent: "center",

        alignItems: "center",

        marginBottom: 18,

    },

    logo: {

        width: 150,

        height: 105,

        resizeMode: "contain",

    },


    /* =========================
       TITLE
    ========================= */

    title: {

        color: Colors.white,

        fontSize: Typography.hero,

        fontWeight: "800",

        textAlign: "center",

        letterSpacing: 1,

    },


    /* =========================
       SUBTITLE
    ========================= */

    subtitle: {

        color: Colors.textSecondary,

        fontSize: Typography.body,

        textAlign: "center",

        marginTop: 12,

        marginBottom: 32,

        lineHeight: 24,

    },


    /* =========================
       CARD
    ========================= */

    card: {

        borderRadius: Radius.xl,

    },


    /* =========================
       FOOTER
    ========================= */

    footer: {

        color: Colors.placeholder,

        textAlign: "center",

        marginTop: 30,

        fontSize: Typography.small,

    },

});