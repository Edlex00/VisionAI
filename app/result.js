import * as FileSystem from "expo-file-system/legacy";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { analyzeImage, PROMPTS } from "../lib/gemini";

export default function ResultScreen() {
  const { image, promptKey } = useLocalSearchParams();

  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function runAnalysis() {
      try {
        if (!image || !promptKey) {
          setResult("Missing image or analysis type.");
          return;
        }

        const base64 = await FileSystem.readAsStringAsync(image, {
          encoding: FileSystem.EncodingType.Base64,
        });

        const prompt = PROMPTS[promptKey];

        if (!prompt) {
          setResult("Invalid analysis type.");
          return;
        }

        const analysis = await analyzeImage(base64, prompt);

        setResult(analysis);
      } catch (err) {
        console.log(err);
        setResult("Unable to analyze image.");
      } finally {
        setLoading(false);
      }
    }

    runAnalysis();
  }, [image, promptKey]);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>VisionAI</Text>

        <Image source={{ uri: image }} style={styles.image} />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>AI Analysis</Text>

          {loading ? (
            <ActivityIndicator size="large" color="#2563EB" />
          ) : (
            <Text style={styles.result}>
              {result || "No analysis available."}
            </Text>
          )}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.buttonText}>Analyze Another Image</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },

  content: {
    alignItems: "center",
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2563EB",
    marginTop: 30,
    marginBottom: 20,
  },

  image: {
    width: 320,
    height: 320,
    borderRadius: 15,
    resizeMode: "cover",
    marginBottom: 25,
  },

  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    marginBottom: 25,
    minHeight: 180,
    justifyContent: "center",
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#111827",
  },

  result: {
    fontSize: 17,
    lineHeight: 28,
    color: "#374151",
  },

  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});
