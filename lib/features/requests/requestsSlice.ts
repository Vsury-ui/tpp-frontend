import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MOCK_REQUESTS, Request } from "@/lib/constants/mockData";

export interface RequestsState {
  requests: Request[];
  filteredRequests: Request[];
  searchTerm: string;
  statusFilter: string;
}

const initialState: RequestsState = {
  requests: MOCK_REQUESTS,
  filteredRequests: MOCK_REQUESTS,
  searchTerm: "",
  statusFilter: "all",
};

const requestsSlice = createSlice({
  name: "requests",
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      requestsSlice.caseReducers.filterRequests(state);
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.statusFilter = action.payload;
      requestsSlice.caseReducers.filterRequests(state);
    },
    filterRequests: (state) => {
      let filtered = state.requests;

      // Apply search filter
      if (state.searchTerm) {
        filtered = filtered.filter((request) =>
          request.applicationId
            .toLowerCase()
            .includes(state.searchTerm.toLowerCase())
        );
      }

      // Apply status filter
      if (state.statusFilter && state.statusFilter !== "all") {
        filtered = filtered.filter(
          (request) => request.status === state.statusFilter
        );
      }

      state.filteredRequests = filtered;
    },
  },
});

export const { setSearchTerm, setStatusFilter, filterRequests } =
  requestsSlice.actions;
export default requestsSlice.reducer;
