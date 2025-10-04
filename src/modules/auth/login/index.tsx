import { Link } from "react-router-dom";

import { Stack } from "@mui/material";

import Button from "../../../components/Button";
import PasswordTextField from "../../../components/HookFormControls/PasswordTextField";
import TextField from "../../../components/HookFormControls/TextField";
import Typography from "../../../components/Typography";
import routes from "../../../routes/routes";
import AuthLayout from "../auth-layout";
import { StyledTypo } from "./styled";
import useLogin from "./vm";

interface LoginProps {
  loginType?: "default" | "agency" | "builder";
}

const Login = ({ loginType = "default" }: LoginProps) => {
  const { formMethods, onSubmit } = useLogin(loginType);
  const { control, handleSubmit, formState } = formMethods;
  const { isSubmitting, errors } = formState;

  // Get title based on login type
  const getTitle = () => {
    switch (loginType) {
      case "agency":
        return "Agency Sign in";
      case "builder":
        return "Builder Sign in";
      default:
        return "Agent Sign in";
    }
  };

  // Get signup text based on login type
  const getSignupText = () => {
    switch (loginType) {
      case "agency":
        return "Don't have an agency account yet ?";
      case "builder":
        return "Don't have a builder account yet ?";
      default:
        return "Don't have an account yet ?";
    }
  };

  // Get signup link based on login type
  const getSignupLink = () => {
    switch (loginType) {
      // case 'agency':
      //   return '/agency/signup';
      // case 'builder':
      //   return '/builder/signup';
      default:
        return routes.signup.url({});
    }
  };

  return (
    <AuthLayout>
      <Stack component={"form"} gap={4} onSubmit={handleSubmit(onSubmit)}>
        <Typography variant="h1Regular">{getTitle()}</Typography>
        <StyledTypo>
          {getSignupText()}
          <Link
            to={getSignupLink()}
            style={{ color: "inherit", textDecoration: "none", marginLeft: 4 }}
          >
            Sign up
          </Link>
        </StyledTypo>
        <TextField
          control={control}
          name="email"
          label="Email"
          rules={{
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email",
            },
          }}
        />
        <PasswordTextField
          control={control}
          name="password"
          label="Password"
          rules={{
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          }}
        />
        <Stack justifyContent="flex-end">
          <StyledTypo>Forgot password?</StyledTypo>
        </Stack>
        <Stack alignItems="flex-end">
          <Button type="submit" disabled={isSubmitting}>
            Login
          </Button>
        </Stack>
      </Stack>
    </AuthLayout>
  );
};

export default Login;
