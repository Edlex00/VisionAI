import * as FileSystem from "expo-file-system/legacy";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { analyzeImage } from "../lib/gemini";
export default function PreviewScreen() {
const { image } = useLocalSearchParams();
const analyze = useCallback(async () => {
try {
if (!image) {
throw new Error("Image not found.");
}
const base64 = await FileSystem.readAsStringAsync(image, {
encoding: FileSystem.EncodingType.Base64,
});
const result = await analyzeImage(base64);
router.replace({
pathname: "/result",
params: {
image,
result,
},
});
} catch (error) {
console.log(error);
Alert.alert(
"Analysis Failed",
error.message || "Unable to analyze image.",
);
}
}, [image]);
useEffect(() => {
analyze();
}, [analyze]);
return (
<View style={styles.container}>
<Image source={{ uri: image }} style={styles.image} />
<ActivityIndicator size="large" color="#2563eb" />
<Text style={styles.text}>AI is analyzing your image...</Text>
</View>
);
}
const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: "#fff",
justifyContent: "center",
alignItems: "center",
},
image: {
width: 300,
height: 400,
borderRadius: 15,
marginBottom: 30,
},
text: {
marginTop: 20,
fontSize: 18,
fontWeight: "600",
},
});