import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useSignIn } from "@clerk/react";
import toast from "react-hot-toast";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Divider,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
import { signInSchema, verifyCodeSchema } from "@/lib/schema";
import { extractErrorMessage } from "@/lib/formatters";
import { MetaData } from "@/components/common/MetaData";

export default function SignInPage() {
  const { signIn, errors, fetchStatus } = useSignIn();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from?.pathname || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState("credentials"); // "credentials" | "verify"
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const isBusy = submitting || googleLoading || fetchStatus === "fetching";

  const finishSignIn = async () => {
    const { error } = await signIn.finalize({
      navigate: ({ decorateUrl }) => {
        const destination = decorateUrl(redirectTarget);
        if (destination.startsWith("http")) {
          window.location.href = destination;
          return;
        }
        navigate(destination, { replace: true });
      },
    });

    if (error) {
      setFormError(extractErrorMessage(error, "Could not complete sign-in."));
      return false;
    }

    toast.success("Welcome back to HopLink.");
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isBusy || !signIn) return;

    setFieldErrors({});
    setFormError("");

    const parsed = signInSchema.safeParse({ email, password });
    if (!parsed.success) {
      const nextErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await signIn.password({
        emailAddress: parsed.data.email,
        password: parsed.data.password,
      });

      if (error) {
        setFormError(extractErrorMessage(error, "Invalid email or password."));
        return;
      }

      if (signIn.status === "complete") {
        await finishSignIn();
        return;
      }

      if (signIn.status === "needs_second_factor" || signIn.status === "needs_client_trust") {
        const sendResult =
          signIn.status === "needs_second_factor"
            ? await signIn.mfa.sendEmailCode()
            : await signIn.emailCode.sendCode();

        if (sendResult?.error) {
          setFormError(
            extractErrorMessage(
              sendResult.error,
              "Additional verification is required. Please check your Clerk sign-in settings."
            )
          );
          return;
        }

        setStep("verify");
        toast.success("Verification code sent to your email.");
        return;
      }

      setFormError("Unable to complete sign-in. Please verify your credentials and try again.");
    } catch (err) {
      setFormError(extractErrorMessage(err, "Unable to sign in right now."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyCode = async (event) => {
    event.preventDefault();
    if (isBusy || !signIn) return;

    setFieldErrors({});
    setFormError("");

    const parsed = verifyCodeSchema.safeParse({ code });
    if (!parsed.success) {
      setFieldErrors({ code: parsed.error.issues[0]?.message || "Enter a valid code." });
      return;
    }

    setSubmitting(true);
    try {
      const result =
        signIn.status === "needs_second_factor"
          ? await signIn.mfa.verifyEmailCode({ code: parsed.data.code })
          : await signIn.emailCode.verifyCode({ code: parsed.data.code });

      if (result?.error) {
        setFormError(extractErrorMessage(result.error, "Invalid verification code."));
        return;
      }

      if (signIn.status === "complete") {
        await finishSignIn();
      } else {
        setFormError("Verification incomplete. Please try again.");
      }
    } catch (err) {
      setFormError(extractErrorMessage(err, "Could not verify the code."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (isBusy || !signIn) return;
    setFormError("");
    setGoogleLoading(true);
    try {
      sessionStorage.removeItem("hoplink_needs_register");
      const { error } = await signIn.sso({
        strategy: "oauth_google",
        redirectUrl: redirectTarget,
        redirectCallbackUrl: "/sso-callback",
      });
      if (error) {
        setFormError(extractErrorMessage(error, "Google sign-in could not be started."));
        setGoogleLoading(false);
      }
    } catch (err) {
      setFormError(extractErrorMessage(err, "Google sign-in could not be started."));
      setGoogleLoading(false);
    }
  };

  const displayedError = formError || errors?.global?.[0]?.message || "";

  return (
    <>
      <MetaData 
      title="Sign In to HopLink | Manage Your Short Links"
      description="Sign in to your HopLink account to create, manage, and control your short links from one simple dashboard."
      image="https://ibb.co/WNjZmZNw"
      url="https://hoplink.netlify.app/sign-in"
      />

      <Box className="hl-surface-card p-6 shadow-2xl sm:p-8">
        <div className="mb-6">
          <Typography variant="h5" component="h1" sx={{ fontWeight: 700, color: "text.primary" }}>
            {step === "credentials" ? "Sign in to HopLink" : "Verify your sign-in"}
          </Typography>
          <Typography variant="body2" sx={{ mt: 0.5, color: "text.secondary" }}>
            {step === "credentials"
              ? "Access your dashboard and manage your short links."
              : `We sent a verification code to ${email}.`}
          </Typography>
        </div>

        {displayedError && (
          <Alert severity="error" sx={{ mb: 2.5 }}>
            {displayedError}
          </Alert>
        )}

        {step === "credentials" ? (
          <>
            <GoogleAuthButton
              label="Sign in with Google"
              loading={googleLoading}
              disabled={isBusy}
              onClick={handleGoogleSignIn}
            />

            <div className="my-5 flex items-center gap-3">
              <Divider className="flex-1" />
              <Typography variant="caption" sx={{ color: "text.muted", textTransform: "uppercase" }}>
                or
              </Typography>
              <Divider className="flex-1" />
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <TextField
                fullWidth
                label="Email address"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                error={Boolean(fieldErrors.email)}
                helperText={fieldErrors.email}
                disabled={isBusy}
                placeholder="you@example.com"
              />

              <TextField
                fullWidth
                label="Password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                error={Boolean(fieldErrors.password)}
                helperText={fieldErrors.password}
                disabled={isBusy}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          onClick={() => setShowPassword((prev) => !prev)}
                          edge="end"
                          size="small"
                          sx={{ color: "text.secondary" }}
                        >
                          {showPassword ? (
                            <VisibilityOffRoundedIcon fontSize="small" />
                          ) : (
                            <VisibilityRoundedIcon fontSize="small" />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                color="primary"
                size="large"
                disabled={isBusy}
                startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : null}
                sx={{ mt: 0.5, py: 1.25 }}
              >
                {submitting ? "Signing in…" : "Sign in"}
              </Button>
            </form>

            <Typography variant="body2" sx={{ mt: 3, textAlign: "center", color: "text.secondary" }}>
              Don&apos;t have an account?{" "}
              <Link
                to="/sign-up"
                className="font-semibold text-amber-300 transition-colors hover:text-amber-200"
              >
                Create one
              </Link>
            </Typography>
          </>
        ) : (
          <form onSubmit={handleVerifyCode} noValidate className="flex flex-col gap-4">
            <TextField
              fullWidth
              autoFocus
              label="Verification code"
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\s+/g, ""))}
              error={Boolean(fieldErrors.code)}
              helperText={fieldErrors.code}
              disabled={isBusy}
              placeholder="123456"
              slotProps={{ htmlInput: { inputMode: "numeric", autoComplete: "one-time-code" } }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              disabled={isBusy}
              startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : null}
            >
              {submitting ? "Verifying…" : "Verify & continue"}
            </Button>

            <Button
              variant="text"
              size="small"
              startIcon={<ArrowBackRoundedIcon fontSize="small" />}
              disabled={isBusy}
              onClick={() => {
                signIn?.reset?.();
                setCode("");
                setFormError("");
                setStep("credentials");
              }}
            >
              Back to sign in
            </Button>
          </form>
        )}
      </Box>
    </>
  );
}
