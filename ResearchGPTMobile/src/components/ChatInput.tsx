import React from "react";

import {
    View,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    Keyboard,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import Colors from "../theme/colors";

type Props = {
    value: string;
    onChangeText: (text: string) => void;
    onSend: () => void;
    loading: boolean;
};

export default function ChatInput({
    value,
    onChangeText,
    onSend,
    loading,
}: Props) {

    const handleSend = () => {

        if (!value.trim() || loading) {
            return;
        }

        // Hide keyboard
        Keyboard.dismiss();

        // Send message
        onSend();
    };

    return (

        <View style={styles.wrapper}>

            <View style={styles.container}>

                <TextInput
                    style={styles.input}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder="Ask anything about your paper..."
                    placeholderTextColor={Colors.textSecondary}
                    multiline
                    textAlignVertical="top"
                    returnKeyType="send"
                    blurOnSubmit={true}
                    onSubmitEditing={handleSend}
                />

                <TouchableOpacity
                    style={[
                        styles.button,
                        (!value.trim() || loading) &&
                        styles.disabledButton,
                    ]}
                    disabled={!value.trim() || loading}
                    onPress={handleSend}
                >

                    {loading ? (

                        <ActivityIndicator
                            color={Colors.background}
                        />

                    ) : (

                        <Ionicons
                            name="arrow-up"
                            size={22}
                            color={Colors.background}
                        />

                    )}

                </TouchableOpacity>

            </View>

        </View>

    );
}

const styles = StyleSheet.create({

    wrapper: {
        backgroundColor: Colors.background,
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderTopWidth: 1,
        borderTopColor: Colors.glassBorder,
    },

    container: {
        flexDirection: "row",
        alignItems: "flex-end",
        backgroundColor: Colors.surface,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
        padding: 8,
    },

    input: {
        flex: 1,
        color: Colors.text,
        fontSize: 16,
        paddingHorizontal: 14,
        paddingVertical: 12,
        maxHeight: 130,
    },

    button: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.primary,
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 8,
    },

    disabledButton: {
        opacity: 0.45,
    },

});