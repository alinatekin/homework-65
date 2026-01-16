import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import { NavLink } from 'react-router-dom';

const ToolbarApp = () => {
    const navItems = [
        { title: 'Home', path: '/' },
        { title: 'About', path: '/pages/about' },
        { title: 'Contacts', path: '/pages/contacts' },
        { title: 'Pricing', path: '/pages/pricing' },
        { title: 'Services', path: '/pages/services' },
        { title: 'Admin', path: '/pages/admin' },
    ];

    return (
        <AppBar position="static" sx={{ mb: 3 }}>
            <Container maxWidth="lg">
                <Toolbar disableGutters>
                    <Typography
                        variant="h6"
                        component="div"
                        sx={{ flexGrow: 1, fontWeight: 'bold' }}
                    >
                        Static Pages
                    </Typography>
                    <Box>
                        {navItems.map((item) => (
                            <Button
                                key={item.title}
                                component={NavLink}
                                to={item.path}
                                sx={{
                                    color: '#fff',
                                    '&.active': {
                                        textDecoration: 'underline',
                                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                    },
                                }}
                            >
                                {item.title}
                            </Button>
                        ))}
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default ToolbarApp;
