import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getUsers, addUser, sendUsersEmail } from '../../services/api';

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUsers();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const createUser = createAsyncThunk(
  'users/createUser',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await addUser(userData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const sendEmailWithUsers = createAsyncThunk(
  'users/sendEmail',
  async (email, { rejectWithValue }) => {
    try {
      const response = await sendUsersEmail(email);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    items: [],
    loading: false,
    error: null,
    emailSending: false,
    emailError: null
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
      state.emailError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Ошибка загрузки пользователей';
      })
      .addCase(createUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Ошибка добавления пользователя';
      })
      .addCase(sendEmailWithUsers.pending, (state) => {
        state.emailSending = true;
        state.emailError = null;
      })
      .addCase(sendEmailWithUsers.fulfilled, (state) => {
        state.emailSending = false;
      })
      .addCase(sendEmailWithUsers.rejected, (state, action) => {
        state.emailSending = false;
        state.emailError = action.payload?.error || 'Ошибка отправки email';
      });
  }
});

export const { clearError } = usersSlice.actions;
export default usersSlice.reducer;