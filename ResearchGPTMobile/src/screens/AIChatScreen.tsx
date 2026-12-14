import React, {
    useEffect,
    useState,
    useRef,
} from "react";

import {
    View,
    SafeAreaView,
    FlatList,
    Modal,
    Pressable,
    TouchableOpacity,
    Text,
    StyleSheet,
    Image,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

import api from "../services/api";
import Colors from "../theme/colors";

import PaperSelector from "../components/ai/PaperSelector";
import ChatBubble from "../components/ChatBubble";
import ChatInput from "../components/ChatInput";
import DrawerMenu from "../components/DrawerMenu";
import TypingIndicator from "../components/TypingIndicator";

import {
    askQuestion,
    loadHistory,
} from "../services/chatServices";

type Message = {
    sender: "user" | "ai";
    text: string;
};

export default function AIChatScreen() {

    const flatList = useRef<FlatList>(null);

    const [messages, setMessages] =
        useState<Message[]>([]);

    const [question, setQuestion] =
        useState("");

    const [history, setHistory] =
        useState<any[]>([]);

    const [paper, setPaper] =
        useState("");

    const [papers, setPapers] =
        useState<any[]>([]);

    const [loading, setLoading] =
        useState(false);

    const [typing, setTyping] =
        useState(false);

    const [drawerVisible, setDrawerVisible] =
        useState(false);


    /* --------------------------------
       INITIALIZE
    -------------------------------- */

    useEffect(() => {

        initialize();

    }, []);


    const initialize = async () => {

        try {

            const token =
                await AsyncStorage.getItem("token");

            const headers = {
                Authorization: `Bearer ${token}`,
            };

            const [
                papersResponse,
                historyResponse,
            ] = await Promise.all([

                api.get("/papers", {
                    headers,
                }),

                loadHistory(),

            ]);


            /* ----------------------------
               PAPERS
            ---------------------------- */

            const paperList =
                (papersResponse.data.papers || []).map(
                    (item: any) => ({

                        ...item,

                        displayName:
                            decodeURIComponent(
                                item.paper_name || ""
                            ),

                    })
                );


            setPapers(paperList);


            /* Select first paper */

            if (paperList.length > 0) {

                setPaper(
                    paperList[0].paper_name
                );

            }


            /* ----------------------------
               HISTORY
            ---------------------------- */

            setHistory(
                historyResponse.data.history || []
            );

        }

        catch (error) {

            console.log(
                "AI CHAT INITIALIZATION ERROR:",
                error
            );

        }

    };


    /* --------------------------------
       SCROLL
    -------------------------------- */

    const scrollBottom = () => {

        setTimeout(() => {

            flatList.current?.scrollToEnd({
                animated: true,
            });

        }, 120);

    };


    /* --------------------------------
       NEW CHAT
    -------------------------------- */

    const newChat = () => {

        setMessages([]);

        setQuestion("");

    };


    /* --------------------------------
       RESTORE HISTORY
    -------------------------------- */

    const restoreHistory = (item: any) => {

        setMessages([

            {
                sender: "user",
                text: item.question,
            },

            {
                sender: "ai",
                text: item.answer,
            },

        ]);

        setDrawerVisible(false);

        setTimeout(() => {
            scrollBottom();
        }, 150);

    };


    /* --------------------------------
       SEND MESSAGE
    -------------------------------- */

    const sendMessage = async () => {

        if (!question.trim()) {
            return;
        }

        if (!paper) {

            alert(
                "Please select a research paper first."
            );

            return;

        }


        const currentQuestion =
            question.trim();


        /* User message */

        const userMessage: Message = {

            sender: "user",

            text: currentQuestion,

        };


        setMessages((prev) => [

            ...prev,

            userMessage,

        ]);


        setQuestion("");

        setTyping(true);

        setLoading(true);

        scrollBottom();


        try {

            /* Ask backend */

            const response =
                await askQuestion(
                    currentQuestion,
                    paper
                );


            const aiMessage: Message = {

                sender: "ai",

                text:
                    response.data.answer ||
                    "I couldn't generate a response.",

            };


            setTyping(false);


            setMessages((prev) => [

                ...prev,

                aiMessage,

            ]);


            /* Refresh history */

            const historyResponse =
                await loadHistory();


            setHistory(
                historyResponse.data.history || []
            );


            scrollBottom();

        }

        catch (error) {

            console.log(
                "AI CHAT ERROR:",
                error
            );

            setTyping(false);

            alert(
                "Failed to get AI response."
            );

        }

        finally {

            setLoading(false);

        }

    };


    /* --------------------------------
       UI
    -------------------------------- */

    return (

        <SafeAreaView
            style={styles.container}
        >

            {/* ============================
                AI DRAWER
            ============================ */}

            <Modal
                visible={drawerVisible}
                transparent
                animationType="slide"
                statusBarTranslucent
                onRequestClose={() =>
                    setDrawerVisible(false)
                }
            >
                <View style={styles.drawerOverlay}>

                    {/* DRAWER */}

                    <View style={styles.drawer}>

                        <DrawerMenu

                            paper={paper}

                            history={history}

                            onNewChat={() => {

                                newChat();

                                setDrawerVisible(false);

                            }}

                            onSelectHistory={restoreHistory}

                            onClose={() =>

                                setDrawerVisible(false)

                            }

                        />

                    </View>

                    {/* OUTSIDE DRAWER */}

                    <TouchableOpacity

                        style={styles.drawerOutside}

                        activeOpacity={1}

                        onPress={() =>

                            setDrawerVisible(false)

                        }

                    />

                </View>

            </Modal>




            {/* ============================
                HEADER
            ============================ */}

            <View style={styles.header}>

                <TouchableOpacity
                    style={styles.menuButton}
                    activeOpacity={0.7}
                    onPress={() =>
                        setDrawerVisible(true)
                    }
                >

                    <Ionicons
                        name="menu"
                        size={27}
                        color={Colors.primary}
                    />

                </TouchableOpacity>


                <View style={styles.headerContent}>

                    <Text style={styles.title}>
                        AI Research Assistant
                    </Text>

                    <Text style={styles.subtitle}>
                        Chat with your research paper
                    </Text>

                </View>


                <Image
                    source={require("../../assets/researchgpt-logo.png")}
                    style={styles.logo}
                />




            </View>


            {/* ============================
                PAPER SELECTOR
            ============================ */}

            <PaperSelector

                papers={papers}

                selectedPaper={paper}

                onSelect={(selectedPaper) =>
                    setPaper(selectedPaper)
                }

            />


            {/* ============================
                CHAT AREA
            ============================ */}

            {messages.length > 0 ? (

                <FlatList

                    ref={flatList}

                    data={messages}

                    keyExtractor={(_, index) =>
                        index.toString()
                    }

                    renderItem={({ item }) => (

                        <ChatBubble
                            sender={item.sender}
                            message={item.text}
                        />

                    )}

                    showsVerticalScrollIndicator={false}

                    contentContainerStyle={
                        styles.chatContainer
                    }

                    onContentSizeChange={
                        scrollBottom
                    }

                />

            ) : (

                /*
                 * Empty chat area.
                 *
                 * Intentionally left empty.
                 * No fake conversation,
                 * no welcome message,
                 * no suggestion cards.
                 */

                <View
                    style={styles.emptyChat}
                />

            )}


            {/* ============================
                TYPING INDICATOR
            ============================ */}

            {typing && (

                <TypingIndicator />

            )}


            {/* ============================
                CHAT INPUT
            ============================ */}

            <ChatInput

                value={question}

                onChangeText={setQuestion}

                onSend={sendMessage}

                loading={loading}

            />

        </SafeAreaView>

    );

}


/* ========================================
   STYLES
======================================== */

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },

    /* ================================
       DRAWER
    ================================ */

    drawerOverlay: {
        flex: 1,
        flexDirection: "row",
        backgroundColor: "rgba(0,0,0,0.65)",
    },

    drawer: {
        width: 320,
        height: "100%",
        backgroundColor: Colors.surface,
    },

    drawerOutside: {
        flex: 1,
    },
    logo: {
        width: 100,
        height: 65,
        resizeMode: "contain",
    },

    /* ================================
       HEADER
    ================================ */

    header: {
        flexDirection: "row",
        alignItems: "center",

        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 18,

        borderBottomWidth: 1,
        borderBottomColor: Colors.glassBorder,
    },

    menuButton: {
        width: 42,
        height: 42,

        borderRadius: 13,

        backgroundColor: Colors.surface,

        borderWidth: 1,
        borderColor: Colors.glassBorder,

        justifyContent: "center",
        alignItems: "center",
    },

    headerContent: {
        flex: 1,
        marginLeft: 14,
    },

    title: {
        color: Colors.text,
        fontSize: 21,
        fontWeight: "700",
    },

    subtitle: {
        color: Colors.textSecondary,
        fontSize: 13,
        marginTop: 4,
    },

    aiIcon: {
        width: 42,
        height: 42,

        borderRadius: 13,

        backgroundColor: "rgba(201,162,39,0.10)",

        borderWidth: 1,
        borderColor: "rgba(201,162,39,0.20)",

        justifyContent: "center",
        alignItems: "center",
    },

    /* ================================
       EMPTY CHAT
    ================================ */

    emptyChat: {
        flex: 1,
    },

    /* ================================
       CHAT
    ================================ */

    chatContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 20,
    },

});