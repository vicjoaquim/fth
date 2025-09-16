using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using GitClone_API___2.Models;
using Microsoft.EntityFrameworkCore;

namespace GitClone_API___2.Context
{
    public class AgendaContext : DbContext
    {
        public AgendaContext(DbContextOptions<AgendaContext> options)
        : base(options) { }

        public DbSet<Contato> Contatos { get; set; }
    }
}