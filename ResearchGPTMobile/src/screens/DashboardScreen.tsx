import React, { useEffect, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import api from "../services/api";

import Header from "../components/Header";
import { StyleSheet } from "react-native";
import SearchBar from "../components/SearchBar";
import ContinueResearchCard from "../components/ContinueResearchCard";

import PaperCard from "../components/PaperCard";
import HistoryCard from "../components/HistoryCard";


export default function DashboardScreen({
  navigation,
}: any) {

  const [loading, setLoading] =
    useState(true);

  const [profile, setProfile] =
    useState({
      name: "",
      email: "",
    });

  const [stats, setStats] =
    useState({
      total_users: 0,
      total_papers: 0,
      total_questions: 0,
    });

  const [papers, setPapers] =
    useState<any[]>([]);

  const [history, setHistory] =
    useState<any[]>([]);

  useEffect(() => {

    loadDashboard();

  }, []);

  const loadDashboard = async () => {

    try {

      const token =
        await AsyncStorage.getItem(
          "token"
        );

      const headers = {

        Authorization:
          `Bearer ${token}`,

      };

      const [

        profileRes,

        dashboardRes,

        papersRes,

        historyRes,

      ] = await Promise.all([

        api.get("/me", {
          headers,
        }),

        api.get("/dashboard", {
          headers,
        }),

        api.get("/papers", {
          headers,
        }),

        api.get("/history", {
          headers,
        }),

      ]);

      console.log("PROFILE", profileRes.data);
      console.log("STATS", dashboardRes.data);
      console.log("PAPERS", papersRes.data);
      console.log("HISTORY", historyRes.data);

      setProfile(
        profileRes.data
      );

      setStats(
        dashboardRes.data
      );

      setPapers(
        (papersRes.data.papers || []).map((paper: any) => ({
          ...paper,
          paper_name: decodeURIComponent(
            paper.paper_name || ""
          ),
        }))
      );

      setHistory(
        (historyRes.data.history || []).map((item: any) => ({
          ...item,
          paper: decodeURIComponent(
            item.paper || ""
          ),
        }))
      );

    } catch (e) {

      console.log(e);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (

      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#020617",
        }}
      >

        <ActivityIndicator
          color="#2563EB"
          size="large"
        />

      </View>

    );

  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#0A0A0D",
      }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 120,
        }}
      >
        <Header
          profile={profile}
          onProfile={() => navigation.navigate("Profile")}
        />

        <SearchBar />

        <ContinueResearchCard
          title={papers[0]?.paper_name || "No Recent Paper"}
          subtitle="Continue where you left off"
          onPress={() => {
            if (papers.length > 0) {
              navigation.navigate("AIChat", {
                paper: papers[0].paper_name,
              });
            }
          }}
        />



        <Text style={styles.sectionTitle}>
          Research Library
        </Text>

        {papers.length === 0 ? (
          <Text style={styles.emptyText}>
            No papers uploaded yet.
          </Text>
        ) : (
          <>
            {papers.slice(0, 3).map((paper, index) => (
              <PaperCard
                key={index}
                paper={paper}
                onPress={() => navigation.navigate("AIChat", {
                  paper: paper.paper_name,
                })}
              />
            ))}
            <TouchableOpacity
              style={styles.viewAllButton}
              onPress={() => navigation.navigate("Papers")}
            >
              <Text style={styles.viewAllText}>
                View all papers
              </Text>
            </TouchableOpacity>
          </>
        )}

        <Text style={styles.sectionTitle}>
          Recent Activity
        </Text>

        {history.slice(0, 3).map((item, index) => (
          <HistoryCard
            key={index}
            history={item}
          />
        ))}

        <TouchableOpacity
          style={styles.viewAllButton}
        >
          <Text style={styles.viewAllText}>
            View Full History
          </Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>
          About ResearchGPT

        </Text>
        <View style={styles.aboutCard}>

          <Text style={styles.aboutHeading}>

            ResearchGPT

          </Text>

          <Text style={styles.version}>

            Version 1.0.0

          </Text>

          <Text style={styles.aboutText}>

            ResearchGPT is an AI-powered research workspace that enables users to upload research papers, interact with AI, generate insights, create reports, and prepare presentations from scientific documents.

          </Text>

          <Text style={styles.developer}>

            Developed by

          </Text>

          <Text style={styles.developerName}>

            Lavanya Chhabra

          </Text>

          <Text style={styles.copyright}>

            © 2026 ResearchGPT

          </Text>

        </View>


      </ScrollView>


    </View>
  );

}

const styles = StyleSheet.create({
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    marginTop: 36,
    marginBottom: 18,
  },

  actionContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 12,
  },



  emptyText: {
    color: "#8B8B8B",
    textAlign: "center",
    marginVertical: 20,
    fontSize: 15,
  },
  viewAllButton: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 15,
  },

  viewAllText: {
    color: "#D4AF37",
    fontWeight: "600",
    fontSize: 15,
  },
  aboutCard: {
    backgroundColor: "#18181B",
    borderRadius: 20,
    padding: 20,
    marginTop: 10,
    marginBottom: 40,
  },

  aboutHeading: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
  },

  version: {
    color: "#D4AF37",
    marginTop: 4,
  },

  aboutText: {
    color: "#A1A1AA",
    lineHeight: 24,
    marginTop: 20,
  },

  developer: {
    color: "#71717A",
    marginTop: 28,
  },

  developerName: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
    marginTop: 5,
  },

  copyright: {
    color: "#71717A",
    marginTop: 18,
  },
});