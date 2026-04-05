import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
  Linking
} from "react-native";
import React, { useState, useCallback, useMemo } from "react";

const TEAM = [
  { id: 1, name: "Ismael Kihagama", role: "Frontend Developer", image: "https://i.pravatar.cc/150?img=32" },
  { id: 2, name: "Jordan Arinda", role: "Backend Developer", image: "https://i.pravatar.cc/150?img=34" },
  { id: 3, name: "Michael Ssebunya", role: "UI/UX Designer", image: "https://i.pravatar.cc/150?img=36" }
];

export default function Home() {

  const [feedback, setFeedback] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [errors, setErrors] = useState({});

  const validate = useCallback(() => {

    let newErrors = {};

    if (!name.trim()) newErrors.name = "Name is required";

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) newErrors.email = "Enter a valid email";

    if (!feedback.trim()) newErrors.feedback = "Feedback cannot be empty";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  }, [name, email, feedback]);



  const sendFeedback = useCallback(() => {

    if (!validate()) return;

    const subject = `Feedback from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nFeedback:\n${feedback}`;

    const mailto = `mailto:musride.devteam@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    Linking.openURL(mailto);

    setName("");
    setEmail("");
    setFeedback("");

  }, [validate, name, email, feedback]);



  const teamMembers = useMemo(() => {

    return TEAM.map(member => (
      <View key={member.id} style={styles.teamCard}>
        <Image source={{ uri: member.image }} style={styles.teamImage} />

        <View style={styles.teamInfo}>
          <Text style={styles.teamName}>{member.name}</Text>
          <Text style={styles.teamRole}>{member.role}</Text>
        </View>
      </View>
    ));

  }, []);



  return (
    <ScrollView
      style={styles.container}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ paddingBottom: 40 }}
    >

      <View style={styles.curve} />

      <View style={styles.contentContainer}>

        <Text style={styles.headerTitle}>Welcome to MusRide!</Text>

        <Image
          source={require("../../assets/images/rider.png")}
          style={styles.handshakeImage}
          resizeMode="contain"
        />

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About MusRide</Text>

          <Text style={styles.sectionText}>
            MusRide is your campus ride-sharing platform that connects riders and passengers efficiently. 
            Enjoy safe, reliable and convenient rides around campus with trusted riders.
          </Text>
        </View>

        {/* Team */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Meet the Team</Text>
          {teamMembers}
        </View>

        {/* Feedback */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Send Feedback</Text>

          <TextInput
            placeholder="Your Name"
            placeholderTextColor="#999"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />
          {errors.name && <Text style={styles.error}>{errors.name}</Text>}

          <TextInput
            placeholder="Your Email"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
          {errors.email && <Text style={styles.error}>{errors.email}</Text>}

          <TextInput
            placeholder="Your Feedback"
            placeholderTextColor="#999"
            style={[styles.input, styles.feedbackInput]}
            multiline
            value={feedback}
            onChangeText={setFeedback}
          />
          {errors.feedback && <Text style={styles.error}>{errors.feedback}</Text>}

          <TouchableOpacity style={styles.submitButton} onPress={sendFeedback}>
            <Text style={styles.submitText}>Send Feedback</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>

          <Text style={styles.footerText}>© 2026 MusRide</Text>

          <View style={styles.socials}>

            <TouchableOpacity onPress={() => Linking.openURL("https://wa.me/256700000000")}>
              <Text style={styles.socialText}>WhatsApp</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => Linking.openURL("https://twitter.com")}>
              <Text style={styles.socialText}>Twitter</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => Linking.openURL("https://instagram.com")}>
              <Text style={styles.socialText}>Instagram</Text>
            </TouchableOpacity>

          </View>
        </View>

      </View>

    </ScrollView>
  );
}



const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#2f6d2f"
  },

  curve: {
    position: "absolute",
    top: -120,
    width: "140%",
    height: 300,
    backgroundColor: "#fb923c",
    borderBottomLeftRadius: 300,
    borderBottomRightRadius: 300,
    left: "-18%"
  },

  contentContainer: {
    marginTop: 170,
    paddingHorizontal: 20
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 20,
    
  },

  handshakeImage: {
    width: "100%",
    height: 180,
    borderRadius: 15,
    marginBottom: 25
  },

  section: {
    marginBottom: 30
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 12
  },

  sectionText: {
    fontSize: 16,
    color: "#E0E0E0",
    lineHeight: 22
  },

  teamCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 3
  },

  teamImage: {
    width: 60,
    height: 60,
    borderRadius: 30
  },

  teamInfo: {
    marginLeft: 12
  },

  teamName: {
    fontSize: 16,
    fontWeight: "700"
  },

  teamRole: {
    color: "#777"
  },

  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 6
  },

  feedbackInput: {
    height: 110,
    textAlignVertical: "top"
  },

  error: {
    color: "#ffdddd",
    marginBottom: 10
  },

  submitButton: {
    backgroundColor: "#fb923c",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10
  },

  submitText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16
  },

  footer: {
    backgroundColor: "#1e4d1e",
    paddingVertical: 20,
    borderRadius: 12,
    alignItems: "center"
  },

  footerText: {
    color: "#fff",
    marginBottom: 10
  },

  socials: {
    flexDirection: "row",
    gap: 20
  },

  socialText: {
    color: "#F4A261",
    fontWeight: "600"
  }

});