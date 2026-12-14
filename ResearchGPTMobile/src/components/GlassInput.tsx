import React, {
    useState,
} from "react";

import {
    View,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardTypeOptions,
} from "react-native";

import { BlurView } from "expo-blur";

import { Ionicons } from "@expo/vector-icons";

import Colors from "../theme/colors";
import Radius from "../theme/radius";

type Props = {

    icon: keyof typeof Ionicons.glyphMap;

    placeholder: string;

    value: string;

    onChangeText: (text: string) => void;

    secureTextEntry?: boolean;

    keyboardType?: KeyboardTypeOptions;

    editable?: boolean;

};

export default function GlassInput({

    icon,

    placeholder,

    value,

    onChangeText,

    secureTextEntry = false,

    keyboardType = "default",

    editable = true,

}: Props) {

    const [focused, setFocused] =
        useState(false);

    const [hidden, setHidden] =
        useState(secureTextEntry);

    return (

        <BlurView

            intensity={40}

            tint="dark"

            style={[

                styles.container,

                focused && styles.focused,

            ]}

        >

            <Ionicons

                name={icon}

                size={22}

                color={
                    focused
                        ? Colors.primary
                        : Colors.placeholder
                }

            />

            <TextInput

                style={styles.input}

                placeholder={placeholder}

                placeholderTextColor={Colors.placeholder}

                value={value}

                onChangeText={onChangeText}

                secureTextEntry={hidden}

                keyboardType={keyboardType}

                autoCapitalize="none"

                autoCorrect={false}

                editable={editable}

                selectionColor={Colors.primary}

                onFocus={() =>
                    setFocused(true)
                }

                onBlur={() =>
                    setFocused(false)
                }

            />

            {

                secureTextEntry &&

                <TouchableOpacity

                    activeOpacity={0.7}

                    onPress={() =>
                        setHidden(!hidden)
                    }

                >

                    <Ionicons

                        name={
                            hidden
                                ? "eye-off-outline"
                                : "eye-outline"
                        }

                        size={22}

                        color={Colors.placeholder}

                    />

                </TouchableOpacity>

            }

        </BlurView>

    );

}

const styles = StyleSheet.create({

    container: {

        flexDirection: "row",

        alignItems: "center",

        height: 62,

        borderRadius: Radius.lg,

        borderWidth: 1,

        borderColor: Colors.glassBorder,

        backgroundColor: Colors.glass,

        overflow: "hidden",

        paddingHorizontal: 18,

        marginBottom: 18,

    },

    focused: {

        borderColor: Colors.primary,

        shadowColor: Colors.primary,

        shadowOpacity: 0.30,

        shadowRadius: 18,

        elevation: 12,

    },

    input: {

        flex: 1,

        marginLeft: 14,

        color: Colors.white,

        fontSize: 16,

    },

});