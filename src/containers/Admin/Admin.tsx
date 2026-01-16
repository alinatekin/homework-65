import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TextField, Button, Select, MenuItem, FormControl, InputLabel, Typography, Container, CircularProgress, type SelectChangeEvent } from '@mui/material';
import { toast } from 'react-toastify';
import type {ApiPage} from "../../types";
import axiosApi from "../../axios-api.ts";

const PAGES = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'contacts', label: 'Contacts' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'services', label: 'Services' },
];

const Admin = () => {
    const navigate = useNavigate();

    const [selectedPage, setSelectedPage] = useState<string>('');
    const [pageData, setPageData] = useState<ApiPage>({
        title: '',
        content: '',
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!selectedPage) {
            setPageData({ title: '', content: '' });
            return;
        }

        const fetchPageData = async () => {
            try {
                setLoading(true);
                const response = await axiosApi.get<ApiPage | null>(`/pages/${selectedPage}.json`);
                if (response.data) {
                    setPageData(response.data);
                } else {
                    setPageData({ title: '', content: '' });
                }
            } catch (error) {
                console.error('Error fetching page data:', error);
                toast.error('Loading was not successful!');
            } finally {
                setLoading(false);
            }
        };

        void fetchPageData();
    }, [selectedPage]);

    const onFieldChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setPageData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const onPageSelectChange = (e: SelectChangeEvent) => {
        setSelectedPage(e.target.value);
    };

    const onFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);
            await axiosApi.put(`/pages/${selectedPage}.json`, pageData);
            toast.success('Saved successfully!');

            navigate(`/pages/${selectedPage}`);
        } catch (error) {
            console.error('Error saving page:', error);
            toast.error('Error saving!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="md" sx={{ mt: 5 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>Edit pages</Typography>

            <form onSubmit={onFormSubmit}>
                <FormControl fullWidth sx={{ mb: 3 }}>
                    <InputLabel id="page-select-label">Select page</InputLabel>
                    <Select
                        labelId="page-select-label"
                        value={selectedPage}
                        label="Select page"
                        onChange={onPageSelectChange}
                    >
                        <MenuItem value="">
                            <em>None</em>
                        </MenuItem>
                        {PAGES.map((page) => (
                            <MenuItem key={page.id} value={page.id}>
                                {page.label}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                {loading && <CircularProgress sx={{ display: 'block', margin: '20px auto' }} />}

                {selectedPage && (
                    <>
                        <TextField
                            fullWidth
                            label="Title"
                            name="title"
                            value={pageData.title}
                            onChange={onFieldChange}
                            sx={{ mb: 3 }}
                            required
                        />

                        <TextField
                            fullWidth
                            label="Content"
                            name="content"
                            value={pageData.content}
                            onChange={onFieldChange}
                            multiline
                            rows={6}
                            sx={{ mb: 3 }}
                            required
                        />

                        <Button type="submit" variant="contained" color="primary">
                            Save
                        </Button>
                    </>
                )}
            </form>
        </Container>
    );
};

export default Admin;
