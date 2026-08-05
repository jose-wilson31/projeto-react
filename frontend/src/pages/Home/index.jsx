import { useRef } from "react";

import api from "../../services/api";

import Users from "../../assets/users.png";
import Button from "../../components/Button";
import { Title } from "../../components/Button/Title/styles";
import TopBackground from "../../components/Button/TopBackground";

import {
  Container,
  Form,
  ContainerInputs,
  Input,
  InputLabel
} from "./styles";

function Home() {

  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  async function registerUser(event) {
    event.preventDefault();

    const name = inputName.current.value;
    const age = Number(inputAge.current.value);
    const email = inputEmail.current.value;

    if (!name || !age || !email) {
      alert("Preencha todos os campos!");
      return;
    }

    const user = {
      name,
      age,
      email
    };
     try {
      const response = await api.post("/users", user);
      console.log("Usuário cadastrado com sucesso:", response.data);
      alert("Usuário cadastrado com sucesso!");
      inputName.current.value = "";
      inputAge.current.value = "";
      inputEmail.current.value = "";
    } catch (error) {
      console.error("Erro ao cadastrar usuário:", error);
      alert("Erro ao cadastrar usuário. Tente novamente.");
    }
    
  }

  return (

    <Container>

      <TopBackground>
        <img src={Users} alt="imagem-usuarios" />
      </TopBackground>

      <Title>Cadastro de Usuários</Title>

      <Form onSubmit={registerUser}>

        <ContainerInputs>

          <div>
            <InputLabel>
              Nome<span>*</span>
            </InputLabel>
            <Input type="text" placeholder="Nome do usuário" ref={inputName} />
          </div>

          <div>
            <InputLabel>
              Idade<span>*</span>
            </InputLabel>
            <Input type="number" placeholder="Idade do usuário" ref={inputAge} />
          </div>

        </ContainerInputs>

        <div style={{ width: '100%' }}>
          <InputLabel>
            Email<span>*</span>
          </InputLabel>
          <Input type="email" placeholder="Email" ref={inputEmail} />
        </div>

        <Button type="submit" theme="primary">Cadastrar</Button>

      </Form>

    <Button type="button" onClick={() => window.location.href = "/list-users"}>
      Lista de Usuários
    </Button>

    </Container >

  )
}

export default Home