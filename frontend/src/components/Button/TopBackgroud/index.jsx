import { Background } from "./styles";
import Users from "../../../assets/users.png";

function TopBackgroundComponent() {
    return (
      <Background>
        <img src={Users} alt="imagem-usuarios" />
      </Background>
    );
}

export default TopBackgroundComponent;