import React, {
  useEffect,
  useReducer,
  useRef,
  useLayoutEffect,
  useCallback,
} from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Paper,
  Typography,
  TextField,
  Box,
  Button,
  MenuItem,
  Alert,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { type RiskProfile, getClientById, saveClient } from "../api/clientApi";

type FormValues = {
  name: string;
  email: string;
  riskProfile: RiskProfile;
};

type UiState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "saving" }
  | { status: "error"; message: string };

type UiAction =
  | { type: "LOAD_START" }
  | { type: "LOAD_SUCCESS" }
  | { type: "SAVE_START" }
  | { type: "SAVE_SUCCESS" }
  | { type: "ERROR"; message: string };

const uiReducer = (state: UiState, action: UiAction): UiState => {
  switch (action.type) {
    case "LOAD_START":
      return { status: "loading" };
    case "LOAD_SUCCESS":
      return { status: "idle" };
    case "SAVE_START":
      return { status: "saving" };
    case "SAVE_SUCCESS":
      return { status: "idle" };
    case "ERROR":
      return { status: "error", message: action.message };
    default:
      return state;
  }
};

const ClientFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [uiState, dispatch] = useReducer(uiReducer, { status: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      email: "",
      riskProfile: "Moderate",
    },
  });

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const formRef = useRef<HTMLDivElement | null>(null);

  // useLayoutEffect: leitura de layout (exemplo)
  useLayoutEffect(() => {
    if (formRef.current) {
      const rect = formRef.current.getBoundingClientRect();
      // Você poderia usar isso para animar, logar ou ajustar layout
      console.log("Form position:", rect.top, rect.left);
    }
  }, []);

  // useEffect: lifecycle - carregar cliente ao editar
  useEffect(() => {
    const loadClient = async () => {
      if (!id) return;
      try {
        dispatch({ type: "LOAD_START" });
        const client = await getClientById(id);
        if (!client) {
          dispatch({ type: "ERROR", message: "Client not found" });
          return;
        }
        reset({
          name: client.name,
          email: client.email,
          riskProfile: client.riskProfile,
        });
        dispatch({ type: "LOAD_SUCCESS" });
      } catch (err) {
        dispatch({ type: "ERROR", message: "Failed to load client" });
      }
    };

    loadClient();
  }, [id, reset]);

  // useEffect + useRef: focar no primeiro campo ao montar
  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, []);

  const onSubmit = useCallback(
    async (data: FormValues) => {
      try {
        dispatch({ type: "SAVE_START" });
        await saveClient({
          id,
          name: data.name,
          email: data.email,
          riskProfile: data.riskProfile,
        });
        dispatch({ type: "SAVE_SUCCESS" });
        navigate("/clients");
      } catch (err) {
        dispatch({
          type: "ERROR",
          message: "Failed to save client",
        });
      }
    },
    [id, navigate]
  );

  const isLoading = uiState.status === "loading";
  const isSaving = uiState.status === "saving";
  const isError = uiState.status === "error";

  return (
    <Paper sx={{ p: 3 }} ref={formRef}>
      <Typography variant="h5" mb={2}>
        {isEditMode ? "Edit Client" : "New Client"}
      </Typography>

      {isError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {uiState.message}
        </Alert>
      )}

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        autoComplete="off"
      >
        <TextField
          label="Name"
          fullWidth
          margin="normal"
          {...register("name", { required: true })}
          inputRef={nameInputRef}
          disabled={isLoading || isSaving || isSubmitting}
        />

        <TextField
          label="Email"
          fullWidth
          margin="normal"
          type="email"
          {...register("email", { required: true })}
          disabled={isLoading || isSaving || isSubmitting}
        />

        <TextField
          label="Risk Profile"
          fullWidth
          margin="normal"
          select
          {...register("riskProfile", { required: true })}
          disabled={isLoading || isSaving || isSubmitting}
        >
          <MenuItem value="Conservative">Conservative</MenuItem>
          <MenuItem value="Moderate">Moderate</MenuItem>
          <MenuItem value="Aggressive">Aggressive</MenuItem>
        </TextField>

        <Box mt={3} display="flex" gap={2}>
          <Button
            variant="contained"
            type="submit"
            disabled={isSaving || isSubmitting}
          >
            {isEditMode ? "Save Changes" : "Create Client"}
          </Button>
          <Button variant="outlined" onClick={() => navigate("/clients")}>
            Cancel
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default ClientFormPage;
