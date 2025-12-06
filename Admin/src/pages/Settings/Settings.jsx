import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Avatar,
  Grid,
  Card,
  CardContent,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from '@mui/material';
import {
  Edit as EditIcon,
  Save as SaveIcon,
  Person as PersonIcon,
  Palette as PaletteIcon,
  CameraAlt as CameraIcon
} from '@mui/icons-material';
import './Settings.css';

const Settings = () => {
  const [profileData, setProfileData] = useState({
    name: localStorage.getItem('adminName') || 'Admin User',
    email: localStorage.getItem('adminEmail') || 'admin@pravidhi.com',
    phone: localStorage.getItem('adminPhone') || '+1 234 567 8900',
    image: localStorage.getItem('adminImage') || null
  });

  const [isEditing, setIsEditing] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('adminTheme') || 'dark');
  const [language, setLanguage] = useState(localStorage.getItem('adminLanguage') || 'en');
  const fileInputRef = useRef(null);

  useEffect(() => {
    // Apply theme
    document.body.className = theme === 'light' ? 'light-theme' : 'dark-theme';
  }, [theme]);

  const handleProfileChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result;
        setProfileData(prev => ({ ...prev, image: imageData }));
        localStorage.setItem('adminImage', imageData);
        // Dispatch custom event to update Layout component immediately
        window.dispatchEvent(new Event('profileUpdated'));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleSave = () => {
    setIsEditing(false);
    // Save to localStorage
    localStorage.setItem('adminName', profileData.name);
    localStorage.setItem('adminEmail', profileData.email);
    localStorage.setItem('adminPhone', profileData.phone);
    localStorage.setItem('adminTheme', theme);
    localStorage.setItem('adminLanguage', language);
    // Dispatch custom event to update Layout component
    window.dispatchEvent(new Event('profileUpdated'));
    alert('Settings saved successfully!');
  };

  const handleThemeChange = (e) => {
    const newTheme = e.target.value;
    setTheme(newTheme);
    localStorage.setItem('adminTheme', newTheme);
  };

  const handleLanguageChange = (e) => {
    const newLanguage = e.target.value;
    setLanguage(newLanguage);
    localStorage.setItem('adminLanguage', newLanguage);
  };

  return (
    <Box className="settings-container">
      <Typography variant="h4" className="settings-title">
        ⚙️ Settings
      </Typography>
      
      <Grid container spacing={3}>
        {/* Profile Settings */}
        <Grid item xs={12} md={6}>
          <Card className="settings-card">
            <CardContent>
              <Box className="card-header">
                <PersonIcon className="card-icon" />
                <Typography variant="h6" className="card-title">
                  Profile Settings
                </Typography>
                <IconButton 
                  onClick={() => setIsEditing(!isEditing)}
                  className="edit-button"
                >
                  {isEditing ? <SaveIcon /> : <EditIcon />}
                </IconButton>
              </Box>
              
              <Box className="profile-section">
                <Box className="profile-image-container">
                  {profileData.image ? (
                    <img 
                      src={profileData.image} 
                      alt="Profile" 
                      className="profile-image"
                    />
                  ) : (
                    <Avatar className="profile-avatar">
                      {profileData.name.charAt(0)}
                    </Avatar>
                  )}
                  <IconButton 
                    className="camera-button"
                    onClick={handleCameraClick}
                  >
                    <CameraIcon />
                  </IconButton>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                </Box>
                
                <Box className="profile-fields">
                  <TextField
                    label="Full Name"
                    value={profileData.name}
                    onChange={(e) => handleProfileChange('name', e.target.value)}
                    disabled={!isEditing}
                    className="profile-input"
                    fullWidth
                    margin="normal"
                  />
                  
                  <TextField
                    label="Email"
                    value={profileData.email}
                    onChange={(e) => handleProfileChange('email', e.target.value)}
                    disabled={!isEditing}
                    className="profile-input"
                    fullWidth
                    margin="normal"
                  />
                  
                  <TextField
                    label="Phone"
                    value={profileData.phone}
                    onChange={(e) => handleProfileChange('phone', e.target.value)}
                    disabled={!isEditing}
                    className="profile-input"
                    fullWidth
                    margin="normal"
                  />
                </Box>
              </Box>
              
              {isEditing && (
                <Button 
                  onClick={handleSave}
                  className="save-button"
                  variant="contained"
                  startIcon={<SaveIcon />}
                >
                  Save Changes
                </Button>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Appearance Settings */}
        <Grid item xs={12} md={6}>
          <Card className="settings-card">
            <CardContent>
              <Box className="card-header">
                <PaletteIcon className="card-icon" />
                <Typography variant="h6" className="card-title">
                  Appearance & Language
                </Typography>
              </Box>
              
              <Box className="appearance-section">
                <FormControl fullWidth margin="normal">
                  <InputLabel className="select-label">Theme</InputLabel>
                  <Select
                    value={theme}
                    onChange={handleThemeChange}
                    className="appearance-select"
                  >
                    <MenuItem value="dark">Dark Theme</MenuItem>
                    <MenuItem value="light">Light Theme</MenuItem>
                    <MenuItem value="auto">Auto</MenuItem>
                  </Select>
                </FormControl>
                
                <FormControl fullWidth margin="normal">
                  <InputLabel className="select-label">Language</InputLabel>
                  <Select
                    value={language}
                    onChange={handleLanguageChange}
                    className="appearance-select"
                  >
                    <MenuItem value="en">English</MenuItem>
                    <MenuItem value="hi">Hindi</MenuItem>
                    <MenuItem value="es">Spanish</MenuItem>
                    <MenuItem value="fr">French</MenuItem>
                  </Select>
                </FormControl>

                <Button 
                  onClick={handleSave}
                  className="save-button"
                  variant="contained"
                  startIcon={<SaveIcon />}
                  style={{ marginTop: '20px' }}
                >
                  Apply Settings
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Settings;