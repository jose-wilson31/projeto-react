import styled from "styled-components";

export const ContainerUsers = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
`;
export const CardUsers = styled.div`
    width: 18vw;
    height: 10vh;
    background-color: #252d48;
    border-radius: 32px;
    display: flex;   
    align-items: center;  
    max-width: 400px;

    h3 {
        color: #fff;
        font-size: 1.2rem;
        margin: 0;
        text-transform: capitalize;
    }
    p {
        font-size: 1rem;
    }

    @media screen and (max-width: 1200px) {
        width: 25vw;
        height: 10vh;
    }
    
`;
export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: #181f36;
    height: 100vh;
`;
export const TrashIcon = styled.div`
    width: 20px;
    height: 20px;
    display: flex;
    text-align: center;
    justify-content: center;
    align-items: center;
    cursor: pointer;

    &:hover {
        transform: scale(1.6);
    }
    &:active {
        opacity: 0.5;  
    }
`;
export const Avatar = styled.div`
    width: 80px;
    height: 80px;

    img {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    object-fit: cover;
    flex-shrink: 0;
    }
`;
