import styled from "styled-components";
import { Game } from "@/types/Game";

const GameCardWrapper = styled.div`
    display: flex;
    flex-direction: column;
    padding: 1rem;
    border: 1px solid #d4b8e0;
    margin: 1rem;
    width: 200px;
    border-radius: 10px;
    background-color: #fdf6ff;
    box-shadow: 0 2px 8px rgba(180, 150, 210, 0.2);
`;

const GameImage = styled.img`
    width: 100%;
    border-radius: 8px;
`;

const GameTitle = styled.h2`
    color: #7a5c99;
    font-size: 1rem;
    margin: 0.5rem 0;
`;

const GameGenre = styled.p`
    color: #b07cc6;
    font-size: 0.85rem;
    margin: 0;
`;

const GameDescription = styled.p`
    color: #6b6b6b;
    font-size: 0.8rem;
`;

const GameRating = styled.p`
    color: #9b7fc4;
    font-weight: bold;
    font-size: 0.85rem;
`;

export default function GameCard(props: Game) {
    return (
        <GameCardWrapper>
            <GameImage src={props.image} alt={props.name} />
            <GameTitle>{props.name}</GameTitle>
            <GameGenre>{props.genre}</GameGenre>
            <GameDescription>
                {props.short_description ? props.short_description : "No description available"}
            </GameDescription>
            <GameRating>Rating: {(props.rating.mean * 100).toFixed(0)}%</GameRating>
        </GameCardWrapper>
    );
}