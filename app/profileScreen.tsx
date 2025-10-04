import { onAuthStateChanged, User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { auth, db } from "../components/firebase/firebaseConfig";

// Importando componentes customizados
import EditProfile from "../components/profileScreen/EditProfile";
import LoginForm from "../components/profileScreen/LoginForm";
import ProfileView from "../components/profileScreen/ProfileView";
import RegisterForm from "../components/profileScreen/RegisterForm";

export default function ProfileScreen() {
  const [user, setUser] = useState<User | null>(null);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const docRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfileData(docSnap.data());
        }
      }
    });
    return unsubscribe;
  }, []);

  // Caso não esteja logado
  if (!user) {
    return (
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 20 }}>
          {mode === "login" ? (
            <LoginForm switchToRegister={() => setMode("register")} />
          ) : (
            <RegisterForm switchToLogin={() => setMode("login")} />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  // Caso logado
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20 }}>
      {isEditing ? (
        <EditProfile profileData={profileData} onCancel={() => setIsEditing(false)} />
      ) : (
        <ProfileView profileData={profileData} onEdit={() => setIsEditing(true)} />
      )}
    </ScrollView>
  );
}
