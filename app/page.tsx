"use client";
import styled from "styled-components";
import { useState } from "react";
import Link from "next/link";

const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 1rem;
`;

const Title = styled.h1`
  color: #5a3e7a;
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  color: #7a5c99;
  font-size: 1.1rem;
  margin-bottom: 1rem;
`;

const SearchInput = styled.input`
  padding: 0.75rem 1rem;
  border: 2px solid #d4b8e0;
  border-radius: 8px;
  font-size: 1rem;
  width: 300px;
  outline: none;
  background-color: #fdf6ff;
  color: #5a3e7a;
`;

const SearchButton = styled(Link)`
  padding: 0.75rem 2rem;
  background-color: #7a5c99;
  color: white;
  border-radius: 8px;
  text-decoration: none;
  font-size: 1rem;
  cursor: pointer;
`;

export default function Home() {
  const [game, setGame] = useState("");

  return (
      <PageWrapper>
        <Title>Game Search</Title>
        <Subtitle>Enter a game name below to see results</Subtitle>
        <SearchInput
            type="text"
            value={game}
            onChange={(e) => setGame(e.target.value)}
        />
        <SearchButton href={`/${game}`}>Search</SearchButton>
      </PageWrapper>
  );
}