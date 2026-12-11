import { getApps, initializeApp } from "firebase/app";
import { getAuth, signInWithPopup } from "firebase/auth";
import {
  getFirebaseClientConfig,
  isFirebaseGoogleConfigured,
  signInWithGooglePopup,
} from "./firebase-client.service";

jest.mock("firebase/app", () => ({
  getApps: jest.fn(() => []),
  initializeApp: jest.fn(() => ({ name: "mock-app" })),
}));

jest.mock("firebase/auth", () => {
  const GoogleAuthProvider = jest.fn(() => ({
    setCustomParameters: jest.fn(),
  }));
  return {
    getAuth: jest.fn(() => ({ currentUser: null })),
    GoogleAuthProvider,
    signInWithPopup: jest.fn(),
  };
});

describe("firebase-client.service", () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
    jest.clearAllMocks();
  });

  it("detects missing config and rejects sign-in", async () => {
    delete process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    delete process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
    delete process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

    expect(getFirebaseClientConfig()).toBeNull();
    expect(isFirebaseGoogleConfigured()).toBe(false);
    await expect(signInWithGooglePopup()).rejects.toThrow("FIREBASE_NOT_CONFIGURED");
  });

  it("initializes firebase app and returns idToken from Google popup", async () => {
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY = "AIzaTest";
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN = "demo.firebaseapp.com";
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID = "demo-proj";

    (signInWithPopup as jest.Mock).mockResolvedValueOnce({
      user: { getIdToken: jest.fn().mockResolvedValueOnce("google-id-token") },
    });

    expect(isFirebaseGoogleConfigured()).toBe(true);
    const token = await signInWithGooglePopup();

    expect(getApps).toHaveBeenCalled();
    expect(initializeApp).toHaveBeenCalledWith({
      apiKey: "AIzaTest",
      authDomain: "demo.firebaseapp.com",
      projectId: "demo-proj",
    });
    expect(getAuth).toHaveBeenCalled();
    expect(token).toBe("google-id-token");
  });
});
