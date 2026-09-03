export default function StatusAPI(usuarios, carregando, erro) {
    if (carregando) return <p>Carregando...</p>
    if (erro) return <p>Erro: {erro}</p>
    if (usuarios.length === 0) return <p>Nenhum usuário encontrado.</p>
}