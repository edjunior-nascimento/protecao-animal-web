export default async function Adocao({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div>
      <h1>Formulário de Adoção</h1>
      <p>Bem-vindo ao nosso formulário de adoção! ID: {id}</p>
    </div>
  );
}