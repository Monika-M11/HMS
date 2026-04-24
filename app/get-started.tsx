import Button from '@/components/Button';
import { Colors } from "@/constants/theme";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

const C = Colors.light;

export default function GettingStarted() {
  const router = useRouter();

const handleLogin = () => {
  router.push("/login"); // or router.replace("/login")
};

  return (
    <LinearGradient
      colors={[C.gradientStart, C.gradientEnd]}
      style={styles.container}
    >
      <View style={styles.content}>

        {/* Illustration */}
        <Image
          source={require("../assets/images/gs2.png")}
          style={styles.image}
          resizeMode="contain"
        />

        {/* Title */}
        <Text style={styles.title}>Start Your Healthcare Journey</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Book appointments, manage records, and stay connected with your care.
        </Text>

        {/* Button */}
        
          
            <Button onPress={handleLogin}style={{ width: "50%" }}   >Get Started</Button>
        

      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  image: {
    width: "80%",
    height: 260,
    marginBottom: 30,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: C.textPrimary,       // #0C2D3A — dark teal
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 15,
    color: C.textSecondary,     // #6B7280
    textAlign: "center",
    marginBottom: 40,
    paddingHorizontal: 10,
  },

  button: {
    backgroundColor: C.primary, // #0E7FAB — deep teal
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 3,
  },

  buttonText: {
    color: C.textInverse,        // #FFFFFF
    fontSize: 16,
    fontWeight: "600",
  },
});