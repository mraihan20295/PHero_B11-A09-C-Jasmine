import {
  createUserWithEmailAndPassword,
  deleteUser,
  EmailAuthProvider,
  GoogleAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updatePassword,
  updateProfile,
  verifyBeforeUpdateEmail,
} from "firebase/auth";
import { AuthContext } from "./AuthContext";
import { auth } from "../firebase/firebase.config";
import { useEffect, useState } from "react";

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const createUser = (email, password) => {
    setIsLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signInUser = (email, password) => {
    setIsLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const googleSignIn = () => {
    setIsLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

  const updateUser = (userInfo) => {
    setIsLoading(true);
    return updateProfile(auth.currentUser, userInfo);
  };

  const actionCodeSettings = {
    url: "http://localhost:5173/settings/account", // Redirect after verification
  };

  const updateEmailonVerify = (newEmail) => {
    setIsLoading(true);
    return verifyBeforeUpdateEmail(
      auth.currentUser,
      newEmail,
      actionCodeSettings
    );
  };

  const updateUserPassword = (newPassword) => {
    setIsLoading(true);
    return updatePassword(auth.currentUser, newPassword);
  };

  const signOutUser = () => {
    setIsLoading(true);
    return signOut(auth);
  };

  const deleteAccount = () => {
    setIsLoading(true);
    return deleteUser(auth.currentUser);
  };

  const reAuthWithPassword = (password) => {
    const authCredential = EmailAuthProvider.credential(user.email, password);
    return reauthenticateWithCredential(auth.currentUser, authCredential);
  };

  const reAuthWithProvider = (provider) => {
    return reauthenticateWithPopup(auth.currentUser, provider);
  };

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });
    return () => {
      unSubscribe();
    };
  }, []);

  const userInfo = {
    user,
    isLoading,
    createUser,
    signInUser,
    googleSignIn,
    signOutUser,
    updateUser,
    updateEmailonVerify,
    updateUserPassword,
    deleteAccount,
    reAuthWithPassword,
    reAuthWithProvider,
  };
  return <AuthContext value={userInfo}>{children}</AuthContext>;
};

export default AuthProvider;
