import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function CreateAccountScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const getPasswordStrength = () => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (!password) {
      return { label: "", color: "#E1E7EF", width: "0%" as const };
    }

    if (score <= 2) {
      return { label: "Weak", color: "#E05252", width: "33%" as const };
    }

    if (score <= 4) {
      return { label: "Medium", color: "#E6A23C", width: "66%" as const };
    }

    return { label: "Strong", color: "#27AE60", width: "100%" as const };
  };

  const strength = getPasswordStrength();

  const handleCreateAccount = async () => {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert("Missing Information", "Please complete all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email.trim())) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        "Weak Password",
        "Your password must contain at least 8 characters.",
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password Mismatch", "Your passwords do not match.");
      return;
    }

    try {
      await AsyncStorage.setItem("slap_user_registered", "true");
      await AsyncStorage.setItem("slap_user_name", name.trim());
      await AsyncStorage.setItem("slap_user_email", email.trim());

      Alert.alert(
        "Account Created",
        "Your demonstration account has been created successfully.",
        [
          {
            text: "Continue",
            onPress: () => router.replace("/(tabs)"),
          },
        ],
      );
    } catch {
      Alert.alert("Error", "Unable to save your account information.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>← Back</Text>
        </Pressable>

        <View style={styles.header}>
          <Text style={styles.logo}>SLAP</Text>
          <Text style={styles.subtitle}>BMS SECURITY SYSTEM</Text>

          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.description}>
            Create your account to access the SLAP-BMS security dashboard.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            placeholderTextColor="#9AA5B5"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#9AA5B5"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Create a password"
              placeholderTextColor="#9AA5B5"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Text style={styles.eyeText}>
                {showPassword ? "Hide" : "Show"}
              </Text>
            </Pressable>
          </View>

          {password.length > 0 && (
            <View style={styles.strengthContainer}>
              <View style={styles.strengthTrack}>
                <View
                  style={[
                    styles.strengthFill,
                    {
                      width: strength.width,
                      backgroundColor: strength.color,
                    },
                  ]}
                />
              </View>
              <Text style={[styles.strengthText, { color: strength.color }]}>
                Password strength: {strength.label}
              </Text>
              <Text style={styles.passwordHint}>
                Use at least 8 characters, including uppercase and lowercase
                letters, numbers and symbols.
              </Text>
            </View>
          )}

          <Text style={styles.label}>Confirm Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Confirm your password"
              placeholderTextColor="#9AA5B5"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
              autoCapitalize="none"
            />
            <Pressable
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <Text style={styles.eyeText}>
                {showConfirmPassword ? "Hide" : "Show"}
              </Text>
            </Pressable>
          </View>

          <Pressable style={styles.button} onPress={handleCreateAccount}>
            <Text style={styles.buttonText}>Create Account</Text>
            <Text style={styles.arrow}>→</Text>
          </Pressable>

          <Pressable
            onPress={() => router.replace("/login")}
            style={styles.signInLink}
          >
            <Text style={styles.signInText}>
              Already have an account?{" "}
              <Text style={styles.signInHighlight}>Sign In</Text>
            </Text>
          </Pressable>
        </View>

        <Text style={styles.footer}>SLAP-BMS · Research Demonstration</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 26,
    paddingTop: 20,
    paddingBottom: 25,
  },
  back: {
    color: "#173B68",
    fontSize: 15,
    fontWeight: "600",
  },
  header: {
    alignItems: "center",
    marginTop: 30,
    marginBottom: 30,
  },
  logo: {
    fontSize: 34,
    fontWeight: "800",
    color: "#173B68",
    letterSpacing: 3,
  },
  subtitle: {
    fontSize: 10,
    fontWeight: "700",
    color: "#718096",
    letterSpacing: 2,
    marginTop: 3,
  },
  title: {
    fontSize: 27,
    fontWeight: "800",
    color: "#172B4D",
    marginTop: 30,
  },
  description: {
    color: "#718096",
    textAlign: "center",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
  },
  form: {
    width: "100%",
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#344563",
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1E7EF",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 15,
    fontSize: 14,
    color: "#172B4D",
  },
  passwordContainer: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1E7EF",
    borderRadius: 12,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 14,
    color: "#172B4D",
  },
  eyeText: {
    color: "#173B68",
    fontSize: 13,
    fontWeight: "700",
    paddingLeft: 10,
  },
  strengthContainer: {
    marginTop: 10,
  },
  strengthTrack: {
    height: 6,
    backgroundColor: "#E1E7EF",
    borderRadius: 10,
    overflow: "hidden",
  },
  strengthFill: {
    height: "100%",
    borderRadius: 10,
  },
  strengthText: {
    fontSize: 12,
    fontWeight: "700",
    marginTop: 7,
  },
  passwordHint: {
    fontSize: 11,
    color: "#8A96A8",
    lineHeight: 17,
    marginTop: 5,
  },
  button: {
    backgroundColor: "#173B68",
    borderRadius: 13,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  arrow: {
    color: "#FFFFFF",
    fontSize: 21,
    marginLeft: 12,
  },
  signInLink: {
    alignItems: "center",
    marginTop: 23,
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
    marginTop: 35,
  },
});
