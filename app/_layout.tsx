import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "transparent" },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)/UploadPrescription" />
      <Stack.Screen name="(tabs)/Womenhealth" />
      <Stack.Screen name="(tabs)/FullBodyPackages" />
    </Stack>
  );
}
