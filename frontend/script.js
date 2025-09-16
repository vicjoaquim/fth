const API_URL = 'http://localhost:5112/api/Contato';

async function listarContatos() {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error('Erro ao buscar contatos');
        const contatos = await res.json();

        const tabela = document.getElementById('tabelaContatos');
        tabela.innerHTML = '';

        contatos.forEach(c => {
            const linha = document.createElement('tr');
            linha.innerHTML = `
                <td>${c.id}</td>
                <td>${c.nome}</td>
                <td>${c.telefone}</td>
                <td>${c.ativo ? 'Sim' : 'Não'}</td>
                <td>
                    <button class="acao editar" onclick="editarContato(${c.id}, '${c.nome}', '${c.telefone}', ${c.ativo})">Editar</button>
                    <button class="acao excluir" onclick="deletarContato(${c.id})">Deletar</button>
                </td>
            `;
            tabela.appendChild(linha);
        });
    } catch (err) {
        console.error(err);
    }
}

// --- Função para adicionar contato ---
document.getElementById('formContato').addEventListener('submit', async (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const ativo = document.getElementById('ativo').checked;

    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, telefone, ativo })
        });

        if (!res.ok) throw new Error('Erro ao adicionar contato');
        document.getElementById('formContato').reset();
        listarContatos();
    } catch (err) {
        console.error(err);
    }
});

// --- Função para deletar contato ---
async function deletarContato(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Erro ao deletar contato');
        listarContatos();
    } catch (err) {
        console.error(err);
    }
}

// --- Função para editar contato (preenche formulário) ---
function editarContato(id, nome, telefone, ativo) {
    document.getElementById('nome').value = nome;
    document.getElementById('telefone').value = telefone;
    document.getElementById('ativo').checked = ativo;

    // Ao enviar, atualiza contato ao invés de criar novo
    document.getElementById('formContato').onsubmit = async (e) => {
        e.preventDefault();
        const novoNome = document.getElementById('nome').value;
        const novoTelefone = document.getElementById('telefone').value;
        const novoAtivo = document.getElementById('ativo').checked;

        try {
            const res = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, nome: novoNome, telefone: novoTelefone, ativo: novoAtivo })
            });

            if (!res.ok) throw new Error('Erro ao atualizar contato');
            document.getElementById('formContato').reset();
            listarContatos();

            // Restaura comportamento padrão de adicionar
            document.getElementById('formContato').onsubmit = adicionarContatoDefault;
        } catch (err) {
            console.error(err);
        }
    };
}

// --- Mantém o submit padrão para adicionar ---
function adicionarContatoDefault(e) {
    e.preventDefault();
    document.getElementById('formContato').dispatchEvent(new Event('submit'));
}
document.getElementById('formContato').onsubmit = adicionarContatoDefault;

// --- Alternância de tema ---
const toggleBtn = document.getElementById('toggleTheme');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');

    // Salva preferência do usuário
    localStorage.setItem('tema', document.body.classList.contains('light-mode') ? 'light' : 'dark');
});

// --- Mantém tema ao recarregar página ---
window.addEventListener('load', () => {
    const temaSalvo = localStorage.getItem('tema');
    if (temaSalvo === 'light') {
        document.body.classList.add('light-mode');
    }
    listarContatos();
});