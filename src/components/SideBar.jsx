import React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import MuiDrawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import ContactsOutlinedIcon from '@mui/icons-material/ContactsOutlined';
import ReceiptOutlinedIcon from '@mui/icons-material/ReceiptOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import TimelineOutlinedIcon from '@mui/icons-material/TimelineOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import PieChartOutlineOutlinedIcon from '@mui/icons-material/PieChartOutlineOutlined';
import { Avatar, Typography } from '@mui/material';
// @ts-ignore
import hhImage from '../images/hh.jpg';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 240;

// Mixins
const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

// Header du drawer
const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

// Drawer stylisé
const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  // @ts-ignore
  ({ theme, open }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    ...(open && {
      ...openedMixin(theme),
      '& .MuiDrawer-paper': openedMixin(theme),
    }),
    ...(!open && {
      ...closedMixin(theme),
      '& .MuiDrawer-paper': closedMixin(theme),
    }),
  })
);

export default function SideBar({ open, handleDrawerClose }) {
  const theme = useTheme();
  let navigate = useNavigate();

  return (
   
    <Drawer variant="permanent" open={open}>
  
      <DrawerHeader>
         
        <IconButton onClick={handleDrawerClose}>
          {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </IconButton>
      </DrawerHeader>
      <Divider />
      <Avatar sx={{mx:"auto" ,width:open? 88:44,height:open? 88:44,transition:"0,25s",border:"3px solid grey"}} alt="Remy Sharp" src={hhImage} />
      <Typography align='center' sx={{fontSize:open? 20 : 0,transition:"0,25s"}} >
  Haifa
</Typography>
<Typography align='center' sx={{fontSize:open? 15 : 0,transition:"0,25s",color:"#1976d2"}} >
  Admin
</Typography>


      <Divider />
      <List>
        {[{"text":"Dashboard","icon":<HomeOutlinedIcon/>,"path":"/"},
        {"text":"Manage Team","icon":< PeopleAltOutlinedIcon/>,"path":"/team"},
      {"text":"contacts Information","icon":<ContactsOutlinedIcon/>,"path":"/contacts"},
     {"text":"Invoices Balances","icon":<ReceiptOutlinedIcon/>,"path":"/invoices"}].map((item) => (
          <ListItem key={item.path} disablePadding sx={{ display: 'block' }}>
            <ListItemButton onClick={()=>{navigate(item.path)}}
              sx={{
                minHeight: 48,
                justifyContent: open ? 'initial' : 'center',
                px: 2.5,bgcolor : location.pathname===item.path? theme.palette.mode==="light"?"lightgray":"gray" :null,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 3 : 'auto',
                  justifyContent: 'center',
                }}
              >
               {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} sx={{ opacity: open ? 1 : 0 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {[{"text":"Profile Form","icon":<Person2OutlinedIcon />,"path":"/form"},
        {"text":"calendar","icon":< CalendarMonthOutlinedIcon />,"path":"/calendar"},
      {"text":"FAQ Page","icon":< HelpOutlineOutlinedIcon />,"path":"/faq"}].map((item) => (
          <ListItem key={item.path} disablePadding sx={{ display: 'block' }}>
            <ListItemButton onClick={()=>{navigate(item.path)}}
              sx={{
                minHeight: 48,
                justifyContent: open ? 'initial' : 'center',
                px: 2.5,
                bgcolor : location.pathname===item.path? "#D3D3D3" :null,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 3 : 'auto',
                  justifyContent: 'center',
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} sx={{ opacity: open ? 1 : 0 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
       <List>
        {[{"text":"Bar chart","icon":<BarChartOutlinedIcon />,"path":"/bar"},
        {"text":"Pie chart","icon":< PieChartOutlineOutlinedIcon  />,"path":"/pie"},
      {"text":"ligne chart","icon":<  TimelineOutlinedIcon  />,"path":"/ligne"},
    {"text":"geography chart","icon":< MapOutlinedIcon />,"path":"/geography"}].map((item) => (
          <ListItem key={item.path} disablePadding sx={{ display: 'block' }}>
            <ListItemButton onClick={()=>{navigate(item.path)}}
              sx={{
                minHeight: 48,
                justifyContent: open ? 'initial' : 'center',
                px: 2.5,bgcolor : location.pathname===item.path? "gray" :null,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 3 : 'auto',
                  justifyContent: 'center',
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} sx={{ opacity: open ? 1 : 0 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}
