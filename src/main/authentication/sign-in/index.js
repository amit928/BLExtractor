/**
=========================================================
* Material Dashboard 2 React - v2.2.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

import { useEffect, useState } from "react";

// react-router-dom components
import { Link, useNavigate } from "react-router-dom";

// @mui material components
import Card from "@mui/material/Card";
import Switch from "@mui/material/Switch";
import Grid from "@mui/material/Grid";
import MuiLink from "@mui/material/Link";

// @mui icons
import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import GoogleIcon from "@mui/icons-material/Google";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";

// Authentication layout components
import BasicLayout from "main/authentication/components/BasicLayout";

// Images
import bgImage from "assets/images/bg-sign-in-basic.jpeg";
import { Button, FormControl, IconButton, InputAdornment, InputLabel, OutlinedInput } from "@mui/material";
import { validator } from "lib/Utils";
import { onSetNotification } from "redux/action";
import { NOTIFICATION_COLOUR } from "lib/Constants";
import { useDispatch, useSelector } from "react-redux";
import { onLogin } from "./action";
import { getUserDataFromStorage } from "lib/Utils";
import { Visibility, VisibilityOff } from "@mui/icons-material";

function Basic() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const common_color = useSelector(store => store.common.common_color)

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setshowPassword] = useState(false)

  const handleSetRememberMe = () => setRememberMe(!rememberMe);

  useEffect(() => {
    if (getUserDataFromStorage('loginData')) {
      if (getUserDataFromStorage('loginData')) {
        navigate('/document');
      }
    }
  }, [])

  const on_login = () => {
    // navigate('/document');
    
    if (email && password) {
      if (validator('email', email)
        && validator('password', password)
      ) {
        var body = {
          "email": email,
          "password": password
        }
        dispatch(onLogin(body, rememberMe, navigate));
      }
    }
    else {
      dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, "Email or Password field should not be empty", true))
    }
  }

  return (
    <BasicLayout image={bgImage}>
      <Card>
        <MDBox
          variant="gradient"
          bgColor="info"
          borderRadius="lg"
          coloredShadow="info"
          mx={2}
          mt={-3}
          p={2}
          mb={1}
          textAlign="center"
        >
          <MDTypography fontSize={13} variant="h4" fontWeight="medium" color="white" mt={1}>
            Sign in
          </MDTypography>
          <Grid container spacing={3} justifyContent="center" sx={{ mt: 1, mb: 2 }}>
            <Grid item xs={2}>
              <MDTypography fontSize={13} component={MuiLink} href="#" variant="body1" color="white">
                <FacebookIcon color="inherit" />
              </MDTypography>
            </Grid>
            <Grid item xs={2}>
              <MDTypography fontSize={13} component={MuiLink} href="#" variant="body1" color="white">
                <GitHubIcon color="inherit" />
              </MDTypography>
            </Grid>
            <Grid item xs={2}>
              <MDTypography fontSize={13} component={MuiLink} href="#" variant="body1" color="white">
                <GoogleIcon color="inherit" />
              </MDTypography>
            </Grid>
          </Grid>
        </MDBox>
        <MDBox pt={4} pb={3} px={3}>
          <MDBox component="form" role="form" >
            <MDBox mb={2}>
              <MDInput type="email" label="Email" onChange={(e) => { setEmail(e.target.value) }} fullWidth />
            </MDBox>
            <MDBox mb={2}>
              <FormControl variant="outlined" fullWidth >
                <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
                <OutlinedInput
                  id="outlined-adornment-password"
                  type={showPassword ? 'text' : 'password'}
                  onChange={(e) => { setPassword(e.target.value) }}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => { setshowPassword(!showPassword) }}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff sx={{ color: common_color.TEXT_COLOR }} fontSize="small" /> : <Visibility sx={{ color: common_color.TEXT_COLOR }} fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  }
                  label="Password"
                />
              </FormControl>
              {/* <MDInput type="password" label="Password" onChange={(e) => { setPassword(e.target.value) }} fullWidth              /> */}
            </MDBox>
            <MDBox display="flex" alignItems="center" ml={-1}>
              <Grid display={'flex'} justifyContent={"space-between"} alignItems={"center"} width={"100%"} >
                <Grid item >
                  <Switch checked={rememberMe} onChange={handleSetRememberMe} />
                  <MDTypography
                    variant="button"
                    fontWeight="regular"
                    color="text"
                    onClick={handleSetRememberMe}
                    sx={{ cursor: "pointer", userSelect: "none", ml: -1 }}
                  >
                    &nbsp;&nbsp;Remember me
                  </MDTypography>
                </Grid>
              </Grid>

            </MDBox>
            <MDBox mt={4} mb={1}>
              <MDButton variant="gradient" color="info" fullWidth onClick={on_login} >
                sign in
              </MDButton>
            </MDBox>
            {/* <MDBox mt={3} mb={1} textAlign="center">
              <MDTypography fontSize={13} variant="button" color="text">
                Don&apos;t have an account?{" "}
                <MDTypography
                  component={Link}
                  to="/authentication/sign-up"
                  variant="button"
                  color="info"
                  fontWeight="medium"
                  textGradient
                >
                  Sign up
                </MDTypography>
              </MDTypography>
            </MDBox> */}
          </MDBox>
        </MDBox>
      </Card>
    </BasicLayout>
  );
}

export default Basic;
