import { ROUTES } from "@/src/constants/routesConstants";
import { Stack } from "expo-router";
import { Provider } from "react-redux";
import store from "../src/redux/store";
import "../global.css";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack>
        <Stack.Screen name={ROUTES.LANDING_PAGE} options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </Provider>
  );
}
