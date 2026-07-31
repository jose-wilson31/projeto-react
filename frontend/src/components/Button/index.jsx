import { Button } from "./styles";

function ButtonComponent({ type, theme, onClick, children }) {
  return (
    <Button type={type} theme={theme} onClick={onClick}>
      {children}
    </Button>
  );
}

export default ButtonComponent;