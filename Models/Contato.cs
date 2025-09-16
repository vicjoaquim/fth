using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace GitClone_API___2.Models
{
    public class Contato
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string Telefone { get; set; } = string.Empty;
    public bool Ativo { get; set; }
}

}