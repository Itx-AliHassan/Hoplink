import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useSignUp } from "@clerk/react";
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
import { registerUser } from "@/components/functions/userFunctions";
import { signUpSchema, verifyCodeSchema } from "@/lib/schema";
import { extractErrorMessage } from "@/lib/formatters";
import { MetaDate } from "@/components/common/MetaDate";

export default function SignUpPage() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState("form"); // "form" | "verify"
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const isBusy = submitting || googleLoading || fetchStatus === "fetching";

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const finalizeAndRegister = async () => {
    const { error } = await signUp.finalize({
      navigate: async ({ session, decorateUrl }) => {
        try {
          const token = await session?.getToken?.();
          if (token) {
            await registerUser({ token });
          } else {
            sessionStorage.setItem("hoplink_needs_register", "1");
          }
        } catch (syncError) {
          toast.error(
            extractErrorMessage(
              syncError,
              "Account created, but workspace sync failed. Try refreshing your dashboard."
            )
          );
        }

        const destination = decorateUrl("/dashboard");
        if (destination.startsWith("http")) {
          window.location.href = destination;
          return;
        }
        navigate(destination, { replace: true });
      },
    });

    if (error) {
      setFormError(extractErrorMessage(error, "Could not finalize your account."));
      return false;
    }

    toast.success("Welcome to HopLink!");
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isBusy || !signUp) return;

    setFieldErrors({});
    setFormError("");

    const parsed = signUpSchema.safeParse({ firstName, lastName, email, password });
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
      const { error } = await signUp.password({
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName || undefined,
        emailAddress: parsed.data.email,
        password: parsed.data.password,
      });

      if (error) {
        setFormError(extractErrorMessage(error, "Could not create your account."));
        return;
      }

      if (signUp.status === "complete") {
        await finalizeAndRegister();
        return;
      }

      if (signUp.unverifiedFields?.includes("email_address")) {
        const sendResult = await signUp.verifications.sendEmailCode();
        if (sendResult?.error) {
          setFormError(extractErrorMessage(sendResult.error, "Failed to send verification code."));
          return;
        }
        setStep("verify");
        setResendCooldown(30);
        toast.success("Verification code sent to your email.");
        return;
      }

      setFormError("Additional requirements are needed to complete sign-up.");
    } catch (err) {
      setFormError(extractErrorMessage(err, "Unable to create account right now."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyEmail = async (event) => {
    event.preventDefault();
    if (isBusy || !signUp) return;

    setFieldErrors({});
    setFormError("");

    const parsed = verifyCodeSchema.safeParse({ code });
    if (!parsed.success) {
      setFieldErrors({ code: parsed.error.issues[0]?.message || "Enter the 6-digit code." });
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await signUp.verifications.verifyEmailCode({
        code: parsed.data.code,
      });

      if (error) {
        setFormError(extractErrorMessage(error, "Invalid or expired verification code."));
        return;
      }

      if (signUp.status === "complete") {
        await finalizeAndRegister();
      } else {
        setFormError("Email verified, but sign-up is not yet complete. Please check required fields.");
      }
    } catch (err) {
      setFormError(extractErrorMessage(err, "Verification failed. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendCode = async () => {
    if (isBusy || resendCooldown > 0 || !signUp) return;
    setFormError("");
    try {
      const { error } = await signUp.verifications.sendEmailCode();
      if (error) {
        setFormError(extractErrorMessage(error, "Could not resend verification code."));
        return;
      }
      setResendCooldown(30);
      toast.success("A new code has been sent.");
    } catch (err) {
      setFormError(extractErrorMessage(err, "Could not resend verification code."));
    }
  };

  const handleGoogleSignUp = async () => {
    if (isBusy || !signUp) return;
    setFormError("");
    setGoogleLoading(true);
    try {
      sessionStorage.setItem("hoplink_needs_register", "1");
      const { error } = await signUp.sso({
        strategy: "oauth_google",
        redirectUrl: "/dashboard",
        redirectCallbackUrl: "/sso-callback",
      });
      if (error) {
        sessionStorage.removeItem("hoplink_needs_register");
        setFormError(extractErrorMessage(error, "Google sign-up could not be started."));
        setGoogleLoading(false);
      }
    } catch (err) {
      sessionStorage.removeItem("hoplink_needs_register");
      setFormError(extractErrorMessage(err, "Google sign-up could not be started."));
      setGoogleLoading(false);
    }
  };

  const displayedError = formError || errors?.global?.[0]?.message || "";

  return (
    <>
      <MetaDate
      title="Create Your HopLink Account | Get Started"
      description="Create your free HopLink account to shorten URLs, manage your links, and stay in control of every destination with ease."
      url="https://hoplink.netlify.app/sign-up"
      image="https://ibb.co/p6vkxxyk"
      />

      <Box className="hl-surface-card p-6 shadow-2xl sm:p-8">
        <div className="mb-6">
          <Typography variant="h5" component="h1" sx={{ fontWeight: 700, color: "text.primary" }}>
            {step === "form" ? "Create your account" : "Verify your email"}
          </Typography>
          <Typography variant="body2" sx={{ mt: 0.5, color: "text.secondary" }}>
            {step === "form"
              ? "Start creating static and dynamic short links with full control."
              : `Enter the 6-digit code sent to ${email}.`}
          </Typography>
        </div>

        {displayedError && (
          <Alert severity="error" sx={{ mb: 2.5 }}>
            {displayedError}
          </Alert>
        )}

        {step === "form" ? (
          <>
            <GoogleAuthButton
              label="Sign up with Google"
              loading={googleLoading}
              disabled={isBusy}
              onClick={handleGoogleSignUp}
            />

            <div className="my-5 flex items-center gap-3">
              <Divider className="flex-1" />
              <Typography variant="caption" sx={{ color: "text.muted", textTransform: "uppercase" }}>
                or
              </Typography>
              <Divider className="flex-1" />
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField
                  fullWidth
                  label="First name"
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  error={Boolean(fieldErrors.firstName)}
                  helperText={fieldErrors.firstName}
                  disabled={isBusy}
                  placeholder="Ali"
                />
                <TextField
                  fullWidth
                  label="Last name"
                  autoComplete="family-name"
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                  error={Boolean(fieldErrors.lastName)}
                  helperText={fieldErrors.lastName}
                  disabled={isBusy}
                  placeholder="Optional"
                />
              </div>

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
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                error={Boolean(fieldErrors.password)}
                helperText={fieldErrors.password || "Minimum 8 characters"}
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

              <div id="clerk-captcha" />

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
                {submitting ? "Creating account…" : "Create account"}
              </Button>
            </form>

            <Typography variant="body2" sx={{ mt: 3, textAlign: "center", color: "text.secondary" }}>
              Already have an account?{" "}
              <Link
                to="/sign-in"
                className="font-semibold text-amber-300 transition-colors hover:text-amber-200"
              >
                Sign in
              </Link>
            </Typography>
          </>
        ) : (
          <form onSubmit={handleVerifyEmail} noValidate className="flex flex-col gap-4">
            <TextField
              fullWidth
              autoFocus
              label="Email verification code"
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
              {submitting ? "Verifying…" : "Verify & enter dashboard"}
            </Button>

            <div className="flex items-center justify-between gap-2 pt-1">
              <Button
                variant="text"
                size="small"
                startIcon={<ArrowBackRoundedIcon fontSize="small" />}
                disabled={isBusy}
                onClick={() => {
                  signUp?.reset?.();
                  setCode("");
                  setFormError("");
                  setStep("form");
                }}
              >
                Start over
              </Button>
              <Button
                variant="text"
                size="small"
                disabled={isBusy || resendCooldown > 0}
                onClick={handleResendCode}
              >
                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend code"}
              </Button>
            </div>
          </form>
        )}
      </Box>
    </>
  );
}
