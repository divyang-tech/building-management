import {
  alpha,
  ListItemButton,
  ListItemIcon,
  MenuItem,
  Stack,
  styled,
  Typography,
} from "@mui/material";

export const Root = styled(Stack)(({ theme }) => ({
  height: "100%",
  width: 280,
  padding: theme.spacing(4.5),
  borderRight: `1px solid ${theme.palette.grey[200]}`,
}));

export const StyledListItem = styled(ListItemButton)(({ theme }) => ({
  flex: 0,
  borderRadius: 12,
  backgroundColor: "transparent", // ✅ fixed
  color: theme.palette.common.black,
  gap: theme.spacing(3),
  "& .MuiListItemIcon-root": {
    color: theme.palette.common.black,
  },
  "&:hover": {
    backgroundColor: theme.palette.action.hover, // ✅ proper hover
  },
  "&.active": {
    background: `linear-gradient(to right, ${theme.palette.primary[800]}, ${theme.palette.primary[700]})`,
    color: theme.palette.common.white,
    "& .MuiListItemIcon-root": {
      color: theme.palette.common.white,
    },
    "&:hover": {
      background: `linear-gradient(to right, ${theme.palette.primary[800]}, ${theme.palette.primary[700]})`, // keep gradient on hover
    },
  },
}));

export const StyledListIcon = styled(ListItemIcon)(({ theme }) => ({
  minWidth: "unset",
}));

export const SubMenuWrapper = styled(Stack)(({ theme }) => ({
  position: "relative",
  marginLeft: theme.spacing(4), // indent submenu
  paddingLeft: theme.spacing(4),

  // vertical line
  "&::before": {
    content: '""',
    position: "absolute",
    left: theme.spacing(2), // aligns with dots
    top: -8,
    bottom: 0,
    width: 1,
    backgroundColor: "#EEF0FD",
  },
}));

export const SubMenuItem = styled(ListItemButton)(({ theme }) => ({
  position: "relative",
  padding: theme.spacing(4.5, 4),
  borderRadius: 8,
  color: theme.palette.common.black,
  "&.active": {
    backgroundColor: "#EEF0FD",
    "&::before": {
      backgroundColor: theme.palette.primary.main, // active dot
    },
  },
  // Dot for each item
  "&::before": {
    content: '""',
    position: "absolute",
    left: `-${theme.spacing(3)}`, // align with line
    top: "50%",
    transform: "translateY(-50%)",
    width: 8,
    height: 8,
    borderRadius: "50%",
    backgroundColor: "#EEF0FD",
    zIndex: 1,
  },
}));

export const ProfileImageWrapper = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(1),
  width: 40,
  height: 40,
  borderRadius: 100,
  backgroundColor: theme.palette.common.white,
  overflow: "hidden",
}));

export const Image = styled("img")(() => ({
  height: "100%",
  width: "100%",
  borderRadius: 100,
}));

export const StyledTypo = styled(Typography)(({ theme }) => ({
  color: "#A1A1A1",
}));

export const ProfileSection = styled(Stack)(({ theme }) => ({
  alignItems: "center",
}));

export const ProfileMenuButton = styled("button")(({ theme }) => ({
  border: "none",
  background: "transparent",
  padding: theme.spacing(1),
  borderRadius: 8,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#A1A1A1",
  transition: "all 0.2s ease",
  "&:hover": {
    backgroundColor: theme.palette.action.hover,
    color: theme.palette.common.black,
  },
}));

export const ProfileMenuItem = styled(MenuItem)(({ theme }) => ({
  gap: theme.spacing(2),
  padding: theme.spacing(2, 3),
  minWidth: 120,
  color: theme.palette.error.main,
  "&:hover": {
    backgroundColor: alpha(theme.palette.error.main, 0.08),
  },
  "& svg": {
    color: theme.palette.error.main,
  },
}));
