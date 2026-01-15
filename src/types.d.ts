export interface ApiPage {
    title: string;
    content: string;
}

export interface PageList {
    [id: string]: ApiPage;
}