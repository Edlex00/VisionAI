import { router, useLocalSearchParams } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function PreviewScreen() {
  const { image } = useLocalSearchParams();

  function openResult(promptKey) {
    router.push({
      pathname: "/result",
      params: {
        image,
        promptKey,
      },
    });
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: image }} style={styles.image} />

      <Pressable style={styles.button} onPress={() => openResult("academic")}>
        <Text style={styles.buttonText}>Academic Analysis</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => openResult("safety")}>
        <Text style={styles.buttonText}>Safety Analysis</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => openResult("inventory")}>
        <Text style={styles.buttonText}>Inventory Analysis</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  image: {
    width: 300,
    height: 400,
    borderRadius: 15,
    marginBottom: 30,
  },

  button: {
    width: "100%",
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
