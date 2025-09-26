import "./ProfileCard.css";

function ProfileCard({ name, age, isStudent }) {
  // Função para exibir alerta com o nome
  const showName = () => {
    alert(`Nome: ${name}`);
  };

  return (
    <div className="card">
      <h2>👤 {name} – {age} anos</h2>
      <p>{isStudent ? "É estudante" : "Não é estudante"}</p>
      <button onClick={showName}>Ver nome</button>
    </div>
  );
}

export default ProfileCard;
