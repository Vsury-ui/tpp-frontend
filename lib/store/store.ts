import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import requestsReducer from "../features/requests/requestsSlice";
import journeyReducer from "../features/journey/journeySlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      requests: requestsReducer,
      journey: journeyReducer,
    },
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
