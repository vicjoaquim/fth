using GitClone_API___2.Context;
using GitClone_API___2.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/[controller]")]
public class ContatoController : ControllerBase
{
    private readonly AgendaContext _context;

    public ContatoController(AgendaContext context)
    {
        _context = context;
    }

    // [ADICIONADO] GET para retornar todos os contatos
    [HttpGet] 
    public async Task<ActionResult<List<Contato>>> ObterTodos()
    {
        var contatos = await _context.Contatos.ToListAsync();
        return Ok(contatos);
    }

    [HttpPost]
    public async Task<IActionResult> Create(Contato contato)
    {
        _context.Contatos.Add(contato);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(ObterPorId), new { id = contato.Id }, contato);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Contato>> ObterPorId(int id)
    {
        var contato = await _context.Contatos.FindAsync(id);
        if (contato == null)
            return NotFound();
        return Ok(contato);
    }

    [HttpGet("ObterPorNome/{nome}")]
    public async Task<ActionResult<List<Contato>>> ObterPorNome(string nome)
    {
        var contatos = await _context.Contatos
            .Where(x => x.Nome.Contains(nome))
            .ToListAsync();

        if (contatos == null || contatos.Count == 0)
            return NotFound("Nenhum contato encontrado com esse nome");

        return Ok(contatos);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Atualizar(int id, Contato contato)
    {
        var contatoBanco = await _context.Contatos.FindAsync(id);
        if (contatoBanco == null)
            return NotFound("Nenhum contato encontrado");

        contatoBanco.Nome = contato.Nome;
        contatoBanco.Telefone = contato.Telefone;
        contatoBanco.Ativo = contato.Ativo;

        _context.Contatos.Update(contatoBanco);
        await _context.SaveChangesAsync();

        return Ok(contatoBanco);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Deletar(int id)
    {
        var contatoBanco = await _context.Contatos.FindAsync(id);
        if (contatoBanco == null)
            return NotFound("Nenhum contato encontrado");

        _context.Contatos.Remove(contatoBanco);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
