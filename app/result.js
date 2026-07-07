import { router, useLocalSearchParams } from "expo-router";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
export default function ResultScreen() {
const { image, result } = useLocalSearchParams();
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
<Text style={styles.result}>
{result || "No analysis available."}
</Text>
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