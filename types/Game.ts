export type Game = {
    id: number;
    name: string;
    image: string;
    genre: string;
    short_description: string;
    rating: {
        mean: number;
        count: number;
    };
};