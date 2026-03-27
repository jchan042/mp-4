"use client";
import { useParams } from "next/navigation";
import useSWR from "swr";
import GameCard from "../components/GameCard";
import styled from "styled-components";
import { Game } from "@/types/Game";
import Link from "next/link";

const PageWrapper = styled.main`
    width: 80vw;
    margin: auto;
    padding: 2rem 0;
`;

const Title = styled.h1`
    color: #5a3e7a;
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
    text-align: center;
`;

const BackButton = styled(Link)`
    display: inline-block;
    margin-bottom: 1.5rem;
    padding: 0.5rem 1.25rem;
    background-color: #7a5c99;
    color: white;
    border-radius: 8px;
    text-decoration: none;
    font-size: 0.9rem;
    cursor: pointer;
`;

const GameCardsContainer = styled.div`
    display: flex;
    flex-flow: row wrap;
`;

export default function ResultsPage() {
    const params = useParams();

    const { data, error } = useSWR(
        `/api/games?game=${params.query}`,
        (url) => fetch(url).then((res) => res.json())
    );

    if (error) return <div>Failed to load</div>;
    if (!data) return <div>Loading...</div>;

    const games = data?.results || [];

    return (
        <PageWrapper>
            <Title>Results for: {params.query}</Title>
            <BackButton href="/">Back to Search</BackButton>
            <GameCardsContainer>
                {games.map((game: Game, i: number) => (
                    <GameCard
                        key={i}
                        id={game.id}
                        name={game.name}
                        image={game.image}
                        genre={game.genre}
                        short_description={game.short_description}
                        rating={game.rating}
                    />
                ))}
            </GameCardsContainer>
        </PageWrapper>
    );
}