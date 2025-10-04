import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

import {
  Collapse,
  ListItemText,
  MenuList,
  Popover,
  Stack,
} from "@mui/material";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  LogOutIcon,
  MoreVerticalIcon,
} from "lucide-react";

import AgencyIcon from "../../../assets/icons/apps.svg?react";
import BillingIcon from "../../../assets/icons/billing.svg?react";
import ListingIcon from "../../../assets/icons/checklist-minimalistic.svg?react";
import OverViewIcon from "../../../assets/icons/exploded-pie.svg?react";
import InsightIcon from "../../../assets/icons/insights.svg?react";
import Logo from "../../../assets/icons/logo-icon-black.svg?react";
import ReportIcon from "../../../assets/icons/report.svg?react";
import MyAccountIcon from "../../../assets/icons/user-circle.svg?react";
import profile from "../../../assets/images/profile.png";
import { clearSession } from "../../../db/auth/reducer";
import { removeCookie } from "../../../db/session";
import routes from "../../../routes/routes";
import Typography from "../../Typography";
import {
  Image,
  ProfileImageWrapper,
  ProfileMenuButton,
  ProfileMenuItem,
  ProfileSection,
  Root,
  StyledListIcon,
  StyledListItem,
  StyledTypo,
  SubMenuItem,
  SubMenuWrapper,
} from "./styles";

const SideBar = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const [openListing, setOpenListing] = useState(false);

  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleProfileMenuClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleProfileMenuClose();

    dispatch(clearSession());

    // ✅ Remove session cookie (if you have this function)
    removeCookie();

    // ✅ Navigate to login using your route helper
    navigate(routes.login.absolutePath);
  };

  const open = Boolean(anchorEl);

  useEffect(() => {
    if (
      [
        `${routes.listingAddProperty.absolutePath}`,
        `${routes.listingManagelistings.absolutePath}`,
      ].includes(location.pathname)
    ) {
      setOpenListing(true);
      navigate(location.pathname);
      return;
    }
    setOpenListing(false);
  }, [location.pathname, navigate]);

  useEffect(() => {
    if (!openListing) return;

    navigate(routes.listingManagelistings.absolutePath);
  }, [navigate, openListing]);

  return (
    <Root gap={4}>
      <Stack gap={8} flex={1} overflow="auto" pr={4}>
        <Stack gap={6}>
          <Logo width={72} height={72} />
          <Stack gap={2}>
            <StyledListItem
              //@ts-ignore
              component={NavLink}
              to={routes.overview.absolutePath}
            >
              <StyledListIcon>
                <OverViewIcon width={24} height={24} />
              </StyledListIcon>
              <ListItemText primary={"Overview"} />
            </StyledListItem>

            <StyledListItem
              onClick={() => setOpenListing(!openListing)}
              className={openListing ? "active" : ""}
            >
              <StyledListIcon>
                <ListingIcon width={24} height={24} />
              </StyledListIcon>
              <ListItemText primary={"Listing"} />
              {openListing ? <ChevronUpIcon /> : <ChevronDownIcon />}
            </StyledListItem>
            <Collapse in={openListing} timeout="auto" unmountOnExit>
              <SubMenuWrapper gap={1}>
                <SubMenuItem
                  //@ts-ignore
                  component={NavLink}
                  to={routes.listingManagelistings.absolutePath}
                >
                  Manage listings
                </SubMenuItem>
                <SubMenuItem
                  //@ts-ignore
                  component={NavLink}
                  to={routes.listingAddProperty.absolutePath}
                >
                  Add Property
                </SubMenuItem>
              </SubMenuWrapper>
            </Collapse>

            <StyledListItem
              //@ts-ignore
              component={NavLink}
              to={routes.insight.absolutePath}
            >
              <StyledListIcon>
                <InsightIcon width={24} height={24} />
              </StyledListIcon>
              <ListItemText primary={"Insight"} />
            </StyledListItem>
            <StyledListItem
              //@ts-ignore
              component={NavLink}
              to={routes.report.absolutePath}
            >
              <StyledListIcon>
                <ReportIcon width={24} height={24} />
              </StyledListIcon>
              <ListItemText primary={"Report"} />
            </StyledListItem>
            <StyledListItem
              //@ts-ignore
              component={NavLink}
              to={routes.agency.absolutePath}
            >
              <StyledListIcon>
                <AgencyIcon width={24} height={24} />
              </StyledListIcon>
              <ListItemText primary={"Agency"} />
            </StyledListItem>

            <StyledListItem
              //@ts-ignore
              component={NavLink}
              to={routes.billing.absolutePath}
            >
              <StyledListIcon>
                <BillingIcon width={24} height={24} />
              </StyledListIcon>
              <ListItemText primary={"Billing"} />
            </StyledListItem>
          </Stack>
        </Stack>
        <Stack gap={2}>
          <Typography variant="paragraphRegular" color="common.black">
            SETTINGS
          </Typography>
          <StyledListItem
            //@ts-ignore
            component={NavLink}
            to={routes.account.absolutePath}
          >
            <StyledListIcon>
              <MyAccountIcon width={24} height={24} />
            </StyledListIcon>
            <ListItemText primary="My Account" />
          </StyledListItem>
        </Stack>
      </Stack>
      {/* <Stack direction="row" gap={2}>
        <ProfileImageWrapper>
          <Image src={profile} />
        </ProfileImageWrapper>
        <Stack>
          <Typography variant="paragraphRegular">Alex Smith</Typography>
          <StyledTypo variant="textSmRegular">Agent</StyledTypo>
        </Stack>
      </Stack> */}
      <ProfileSection direction="row" gap={2}>
        <ProfileImageWrapper>
          <Image src={profile} />
        </ProfileImageWrapper>
        <Stack flex={1}>
          <Typography variant="paragraphRegular">Alex Smith</Typography>
          <StyledTypo variant="textSmRegular">Agent</StyledTypo>
        </Stack>
        <ProfileMenuButton onClick={handleProfileMenuClick}>
          <MoreVerticalIcon size={20} />
        </ProfileMenuButton>
      </ProfileSection>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleProfileMenuClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
      >
        <MenuList>
          <ProfileMenuItem onClick={handleLogout}>
            <LogOutIcon size={16} />
            Logout
          </ProfileMenuItem>
        </MenuList>
      </Popover>
    </Root>
  );
};

export default SideBar;
