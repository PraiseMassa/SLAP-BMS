import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function WelcomeScreen() {
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkRegistration = async () => {
      try {
        const registered = await AsyncStorage.getItem("slap_user_registered");

        if (registered === "true") {
          router.replace("/login");
        }
      } catch {
        // If storage cannot be read, keep the welcome page visible.
      } finally {
        setChecking(false);
      }
    };

    checkRegistration();
  }, []);

  if (checking) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#173B68" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>SLAP</Text>
          <Text style={styles.logoSubtitle}>BMS SECURITY SYSTEM</Text>
        </View>

        <View style={styles.hero}>
          <View style={styles.iconCircle}>
            <Text style={styles.shield}>🛡️</Text>
          </View>

          <Text style={styles.title}>
            Secure Your Building.
            {"\n"}
            Protect Your Devices.
          </Text>

          <Text style={styles.description}>
            A lightweight authentication demonstration for secure Building
            Management Systems and IoT device communication.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Welcome to SLAP-BMS</Text>
          <Text style={styles.infoText}>
            Explore device authentication, gateway communication, security
            monitoring and protocol verification through an interactive demo.
          </Text>
        </View>

        <Pressable
          style={styles.button}
          onPress={() => router.push("/create-account")}
        >
          <Text style={styles.buttonText}>Create Account</Text>
          <Text style={styles.arrow}>→</Text>
        </Pressable>

        <Pressable
          style={styles.signInLink}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.signInText}>
            Already have an account?{" "}
            <Text style={styles.signInHighlight}>Sign In</Text>
          </Text>
        </Pressable>

        <Text style={styles.footer}>SLAP-BMS · Research Demonstration</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    paddingHorizontal: 26,
    paddingTop: 35,
    paddingBottom: 20,
    justifyContent: "space-between",
  },
  logoContainer: {
    alignItems: "center",
  },
  logo: {
    fontSize: 36,
    fontWeight: "800",
    color: "#173B68",
    letterSpacing: 3,
  },
  logoSubtitle: {
    fontSize: 10,
    fontWeight: "700",
    color: "#718096",
    letterSpacing: 2,
    marginTop: 3,
  },
  hero: {
    alignItems: "center",
    marginVertical: 20,
  },
  iconCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#E4EDFA",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },
  shield: {
    fontSize: 52,
  },
  title: {
    fontSize: 29,
    fontWeight: "800",
    color: "#172B4D",
    textAlign: "center",
    lineHeight: 38,
  },
  description: {
    fontSize: 15,
    color: "#718096",
    textAlign: "center",
    lineHeight: 24,
    marginTop: 16,
    paddingHorizontal: 5,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E7ECF3",
    marginBottom: 22,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#173B68",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: "#718096",
    lineHeight: 21,
  },
  button: {
    backgroundColor: "#173B68",
    paddingVertical: 18,
    paddingHorizontal: 22,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  arrow: {
    color: "#FFFFFF",
    fontSize: 22,
    marginLeft: 12,
  },
  signInLink: {
    alignItems: "center",
    marginTop: 18,
  },
  signInText: {
    fontSize: 13,
    color: "#718096",
  },
  signInHighlight: {
    color: "#173B68",
    fontWeight: "800",
  },
  footer: {
    textAlign: "center",
    color: "#9AA5B5",
    fontSize: 11,
    marginTop: 20,
  },
});
