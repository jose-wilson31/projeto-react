import styled from "styled-components";

export const Container = styled.div`
  background-color: #181f36;
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: space-evenly;
  padding: 20px;
  height: 100vh;
`;
export const TopBackground = styled.div`
  background: linear-gradient(to right, #fe7e5d, #7f3841);
  height: 30vh;
  width: 90vw;
  max-width: 800px;
  border-radius: 30px;
  display: flex;
  align-items: center;
  justify-content: center;

  img{
    max-width: 100%;
    max-height: 100%;
  }
`;
export const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  max-width: 500px;
`;
export const ContainerInputs = styled.div`
  display: flex;
  gap: 20px;
`;
export const Input = styled.input`
  border-radius: 10px;
  border: 1px solid #d2dae2;
  background-color: #fff;
  padding: 12px 20px;
  outline: none;
  width: stretch;
`;
export const InputLabel = styled.label`
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  display: flex;
  justify-content: left;

  span{
    color: #ef4f45;
    font-weight: bold;
  }
`;
export const Button = styled.button`
  background-color: #fe7e5d;
  color: #fff;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: bold;
  border-radius: 10px;
  padding: 12px 20px;
  cursor: pointer;

  &:hover {
    background-color: #7f3841;
  }
  &:active {
    background-color: #fe7e5d;
  }
`;
export const Title = styled.h1`
  color: #fff;
  text-align: center;
  font-size: 38px;
  font-style: normal;
  font-weight: 600;
`;