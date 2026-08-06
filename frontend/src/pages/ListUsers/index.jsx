import TopBackground from "../../components/Button/TopBackground/index";
import { Button } from "../../components/Button/styles";
import { Title } from "../../components/Button/Title/styles";
import { useEffect, useState } from "react";
import api from "../../services/api";
import Users from "../../assets/users.png";
import Trash from "../../assets/trash.svg";
import MaleAvatar from "../../assets/male.png";
import FemaleAvatar from "../../assets/female.png";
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
console.log(response.data);
        setUsers(data);

      } catch (error) {
        console.error("Erro ao buscar usuários:", error);
      }
    }
    fetchUsers();
  }, []);

  async function deleteUser(userId) {
    try {
      await api.delete(`/users/${userId}`);
      setUsers((prevUsers) => prevUsers.filter((user) => user._id !== userId));
    } catch (error) {
      console.error("Erro ao deletar usuário:", error);
    }
  }

  const avatar = (user) =>
    user.gender === "female" ? FemaleAvatar : MaleAvatar;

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
          <CardUsers key={`${user._id}`}>
            <Avatar>
              <img
                src={avatar(user)}
                alt={`user.${user.name}`}
              />
            </Avatar>
            <div>
              <h3>{user.name}</h3>
              <p>{user.age}</p>
              <p>{user.email}</p>
            </div>

            <TrashIcon onClick={() => deleteUser(user._id)}>
              <img src={Trash} alt="Excluir" />
            </TrashIcon>
          </CardUsers>
        ))}
      </ContainerUsers>
      <Button onClick={() => window.history.back()}>Voltar</Button>

    </Container>
  );
}

export default ListUsers;