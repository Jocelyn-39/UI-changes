import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, IconButton, InputBase, Select, MenuItem } from '@mui/material';
import { styled } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import HubIcon from '@mui/icons-material/Hub';
import { useAuth } from '../../context/AuthContext.jsx';

const StyledAppBar = styled(AppBar)({
  background: '#fff',
  boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
});

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: '#f1f3f4',
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0.5, 2),
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

function Navbar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchCategory, setSearchCategory] = useState('users');
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmedQuery = searchTerm.trim();
    
    if (trimmedQuery) {
      navigate(`/search?cat=${searchCategory}&q=${trimmedQuery}`);
      setSearchTerm('');
    }
  };

  return (
    <StyledAppBar position="sticky">
      <Toolbar>
        <IconButton edge="start" color="primary" aria-label="logo">
          <HubIcon fontSize="large" />
        </IconButton>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            flexGrow: 1,
            color: '#0a66c2',
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          DupLinkedIn
        </Typography>

        {currentUser && (
          <Search>
            <Select
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              variant="standard"
              sx={{ mr: 1, minWidth: 120 }}
            >
              <MenuItem value="users">Users</MenuItem>
              <MenuItem value="posts">Posts</MenuItem>
              <MenuItem value="hashtags">Hashtags</MenuItem>
            </Select>
            <InputBase
              placeholder={`Search ${searchCategory}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSearchSubmit(e);
                }
              }}
              sx={{ ml: 1, flex: 1 }}
            />
            <IconButton type="submit" onClick={handleSearchSubmit}>
              <SearchIcon />
            </IconButton>
          </Search>
        )}
        
        {currentUser ? (
          <>
            <IconButton
              color="primary"
              onClick={toggleNotifications}
              sx={{ mr: 2 }}
            >
              <NotificationsIcon />
            </IconButton>
            <Button
              component={Link}
              to={`/profile/${currentUser.userId}`}
              color="primary"
              sx={{ mr: 2 }}
            >
              Profile
            </Button>
            <Button
              onClick={handleLogout}
              variant="outlined"
              color="primary"
            >
              Logout
            </Button>
          </>
        ) : (
          <>
            <Button
              component={Link}
              to="/login"
              color="primary"
              sx={{ mr: 2 }}
            >
              Login
            </Button>
            <Button
              component={Link}
              to="/register"
              variant="contained"
              color="primary"
            >
              Register
            </Button>
          </>
        )}
      </Toolbar>
    </StyledAppBar>
  );
}

export default Navbar;