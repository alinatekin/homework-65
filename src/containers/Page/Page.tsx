import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Typography, CircularProgress, Box } from '@mui/material';
import axiosApi from '../../axios-api.ts';
import type {ApiPage} from "../../types";

const Page = () => {
    const { pageName } = useParams<{ pageName: string }>();

    const [pageData, setPageData] = useState<ApiPage | null>(null);
    const [loading, setLoading] = useState(false);

    const fetchPage = useCallback(async (name: string) => {
        try {
            setLoading(true);
            const response = await axiosApi.get<ApiPage | null>(`/pages/${name}.json`);

            if (response.data) {
                setPageData(response.data);
            } else {
                setPageData(null);
            }
        } catch (e) {
            console.error("Error loading this page", e);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (pageName) {
            void fetchPage(pageName);
        }
    }, [pageName, fetchPage]);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!pageData) {
        return <Typography variant="h4">Страница не найдена!</Typography>;
    }

    return (
        <Box sx={{ mt: 3 }}>
            <Typography variant="h3" gutterBottom>
                {pageData.title}
            </Typography>
            <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
                {pageData.content}
            </Typography>
        </Box>
    );
};

export default Page;
