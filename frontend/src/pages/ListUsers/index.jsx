import TopBackground from "../../components/Button/TopBackground/index";
import { Button } from "../../components/Button/styles";
import { Title } from "../../components/Button/Title/styles";
import { useEffect, useState } from "react";
import api from "../../services/api";
import Users from "../../assets/users.png";
import {
  Container, ContainerUsers,
  CardUsers, TrashIcon, Avatar
} from "./styles";





function ListUsers() {

  const [users, setUsers] = useState([]);
  useEffect(() => {

    async function fetchUsers() {

      try {
        const response = await api.get("/users");
        const data = response.data;

        setUsers(data);

      } catch (error) {
        console.error("Erro ao buscar usuários:", error);
      }
    }
    fetchUsers();
  }, []);


  return (
    <Container>

      <div>
        <TopBackground>
          <img src={Users} alt="imagem-usuarios" />
        </TopBackground>
      </div>

      <Title>Lista de Usuários</Title>

      <ContainerUsers>
        {users.map((user) => (
          <CardUsers key={user.id}>
            <Avatar>
              <img
                src={`https://api.dicebear.com/9.x/avataaars/svg?seed=
                  ${user.email}&gender=${user.gender || "male"}`}
                alt={user.name}
              />
            </Avatar>
            <div>
              <h3>{user.name}</h3>
              <p>{user.age}</p>
              <p>{user.email}</p>
            </div>

            <TrashIcon>
              <img src={"../../src/assets/trash.svg"} alt="" />
            </TrashIcon>
          </CardUsers>
        ))}
      </ContainerUsers>
      <Button onClick={() => window.history.back()}>Voltar</Button>

    </Container>
  );
}

export default ListUsers;