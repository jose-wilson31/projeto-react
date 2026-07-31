import { Background } from "../../components/Button/TopBackgroud/styles";
import { Button } from "../../components/Button/styles";
import Users from "../../assets/users.png";
import { Container } from "../Home/styles";





function ListUsers() {
  return (
    <Container>

      <div>
        <Background>
          <img src={Users} alt="imagem-usuarios" />
        </Background>
      </div> 
            
        <h1>Lista de Usuários</h1>
        <Button onClick={() => window.history.back()}>Voltar</Button>
      
    </Container>
  );
}

export default ListUsers;