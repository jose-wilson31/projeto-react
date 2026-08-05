import styled from "styled-components";

export const Button = styled.button`
 background-color: ${({ theme }) => 
 (theme === "primary" ? "#fe7e5d" : "transparent")};
  color: #fff;
  border: ${({ theme }) => 
  (theme === "primary" ? "none" : "1px solid #fff")};
  display: flex;
  align-items: center;
  font-size: 16px;
  font-weight: bold;
  border-radius: 10px;
  margin-top: 10px;
  padding: 12px 20px;
  cursor: pointer;

  &:hover {
    background-color: #7f3841;
  }
  &:active {
    background-color: #fe7e5d;
  }
`;
